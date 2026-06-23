// CSV Parser - Handle CSV import/export operations

class CSVParser {
    constructor() {
        this.delimiters = {
            comma: ',',
            semicolon: ';',
            tab: '\t'
        };
        
        this.dateFormats = [
            'MM/DD/YYYY',
            'DD/MM/YYYY',
            'YYYY-MM-DD',
            'MM-DD-YYYY',
            'DD-MM-YYYY'
        ];
    }
    
    // Parse CSV string to JSON
    parseCSV(csvString, options = {}) {
        const {
            delimiter = ',',
            hasHeaders = true,
            dateFormat = 'MM/DD/YYYY'
        } = options;
        
        const lines = csvString.split('\n').filter(line => line.trim());
        
        if (lines.length === 0) {
            throw new Error('CSV file is empty');
        }
        
        let headers = [];
        let data = [];
        
        // Detect delimiter if not specified
        const detectedDelimiter = delimiter === 'auto' ? this.detectDelimiter(csvString) : delimiter;
        
        // Parse headers
        if (hasHeaders) {
            headers = this.parseLine(lines[0], detectedDelimiter);
            lines.shift();
        } else {
            // Generate default headers
            const firstRow = this.parseLine(lines[0], detectedDelimiter);
            headers = firstRow.map((_, index) => `Column${index + 1}`);
        }
        
        // Parse data rows
        data = lines.map(line => {
            const values = this.parseLine(line, detectedDelimiter);
            const row = {};
            
            headers.forEach((header, index) => {
                if (index < values.length) {
                    row[this.sanitizeHeader(header)] = this.parseValue(values[index], header);
                }
            });
            
            return row;
        });
        
        return {
            headers,
            data,
            delimiter: detectedDelimiter,
            totalRows: data.length
        };
    }
    
    // Detect CSV delimiter
    detectDelimiter(csvString) {
        const firstLine = csvString.split('\n')[0];
        const delimiters = [',', ';', '\t', '|'];
        
        let bestDelimiter = ',';
        let maxCount = 0;
        
        delimiters.forEach(delimiter => {
            const count = (firstLine.match(new RegExp(delimiter, 'g')) || []).length;
            if (count > maxCount) {
                maxCount = count;
                bestDelimiter = delimiter;
            }
        });
        
        return bestDelimiter;
    }
    
    // Parse a single line
    parseLine(line, delimiter) {
        const result = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const nextChar = line[i + 1];
            
            if (char === '"' && !inQuotes) {
                inQuotes = true;
            } else if (char === '"' && inQuotes && nextChar === '"') {
                current += '"';
                i++; // Skip next quote
            } else if (char === '"' && inQuotes) {
                inQuotes = false;
            } else if (char === delimiter && !inQuotes) {
                result.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        
        result.push(current.trim());
        return result;
    }
    
    // Parse cell value based on content
    parseValue(value, header = '') {
        if (value === '' || value === null || value === undefined) {
            return null;
        }
        
        // Try to parse as number
        const trimmedValue = value.trim();
        
        // Check for currency
        if (this.isCurrency(trimmedValue)) {
            return this.parseCurrency(trimmedValue);
        }
        
        // Check for date
        if (this.isDate(trimmedValue) || header.toLowerCase().includes('date')) {
            return this.parseDate(trimmedValue);
        }
        
        // Check for number
        const asNumber = Number(trimmedValue.replace(/[^0-9.-]/g, ''));
        if (!isNaN(asNumber) && trimmedValue !== '') {
            return asNumber;
        }
        
        // Return as string
        return trimmedValue;
    }
    
    // Check if value is currency
    isCurrency(value) {
        return /^[$€£¥]?\s*-?\s*[\d,]+(\.\d{2})?\s*$/.test(value) || 
               /^-?\s*[\d,]+(\.\d{2})?\s*[$€£¥]?\s*$/.test(value);
    }
    
    // Parse currency value
    parseCurrency(value) {
        const numericValue = value.replace(/[^0-9.-]/g, '');
        return parseFloat(numericValue);
    }
    
    // Check if value is date
    isDate(value) {
        return !isNaN(Date.parse(value)) || 
               /^\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}$/.test(value) ||
               /^\d{4}[\/\-\.]\d{1,2}[\/\-\.]\d{1,2}$/.test(value);
    }
    
    // Parse date value
    parseDate(value) {
        // Try standard Date.parse first
        const parsedDate = Date.parse(value);
        if (!isNaN(parsedDate)) {
            return new Date(parsedDate).toISOString().split('T')[0];
        }
        
        // Try common formats
        const formats = [
            { regex: /^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})$/, parts: [1, 0, 2] }, // MM/DD/YYYY
            { regex: /^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2})$/, parts: [1, 0, 2] }, // MM/DD/YY
            { regex: /^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/, parts: [2, 1, 0] }, // YYYY/MM/DD
        ];
        
        for (const format of formats) {
            const match = value.match(format.regex);
            if (match) {
                const month = parseInt(match[format.parts[0] + 1]) - 1;
                const day = parseInt(match[format.parts[1] + 1]);
                let year = parseInt(match[format.parts[2] + 1]);
                
                // Handle 2-digit years
                if (year < 100) {
                    year += 2000; // Assumes 21st century
                }
                
                const date = new Date(year, month, day);
                if (!isNaN(date.getTime())) {
                    return date.toISOString().split('T')[0];
                }
            }
        }
        
        // Return as is if can't parse
        return value;
    }
    
    // Sanitize header names
    sanitizeHeader(header) {
        return header
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '_')
            .replace(/^_+|_+$/g, '')
            .replace(/_+/g, '_');
    }
    
    // Convert JSON to CSV
    jsonToCSV(data, options = {}) {
        const {
            delimiter = ',',
            includeHeaders = true,
            fields = null
        } = options;
        
        if (!Array.isArray(data) || data.length === 0) {
            return '';
        }
        
        // Determine fields to export
        const exportFields = fields || Object.keys(data[0]);
        
        // Escape values for CSV
        const escapeValue = (value) => {
            if (value === null || value === undefined) {
                return '';
            }
            
            const stringValue = String(value);
            
            // Escape quotes and wrap in quotes if contains delimiter or quotes
            if (stringValue.includes('"') || stringValue.includes(delimiter) || stringValue.includes('\n')) {
                return '"' + stringValue.replace(/"/g, '""') + '"';
            }
            
            return stringValue;
        };
        
        // Generate CSV lines
        const lines = [];
        
        // Add headers
        if (includeHeaders) {
            lines.push(exportFields.map(escapeValue).join(delimiter));
        }
        
        // Add data rows
        data.forEach(row => {
            const values = exportFields.map(field => escapeValue(row[field]));
            lines.push(values.join(delimiter));
        });
        
        return lines.join('\n');
    }
    
    // Detect CSV format (bank-specific)
    detectBankFormat(headers) {
        const headerString = headers.join(',').toLowerCase();
        
        const formats = {
            chase: ['posting date', 'description', 'amount', 'type'],
            boa: ['date', 'description', 'amount', 'running bal'],
            wellsFargo: ['date', 'amount', 'description'],
            citi: ['status', 'date', 'description', 'amount'],
            custom: []
        };
        
        for (const [bank, bankHeaders] of Object.entries(formats)) {
            if (bankHeaders.every(header => headerString.includes(header))) {
                return bank;
            }
        }
        
        return 'custom';
    }
    
    // Map CSV columns to standard transaction format
    mapToTransactionFormat(row, bankFormat) {
        const mappings = {
            chase: {
                date: 'posting date',
                description: 'description',
                amount: 'amount',
                type: 'type'
            },
            boa: {
                date: 'date',
                description: 'description',
                amount: 'amount',
                balance: 'running bal'
            },
            wellsFargo: {
                date: 'date',
                description: 'description',
                amount: 'amount'
            },
            citi: {
                date: 'date',
                description: 'description',
                amount: 'amount',
                status: 'status'
            }
        };
        
        const mapping = mappings[bankFormat] || {};
        const transaction = {
            date: row[mapping.date] || row.date || row.Date || '',
            description: row[mapping.description] || row.description || row.Description || '',
            amount: parseFloat(row[mapping.amount] || row.amount || row.Amount || 0),
            type: this.determineTransactionType(row, mapping),
            category: '',
            account: bankFormat.charAt(0).toUpperCase() + bankFormat.slice(1),
            status: 'pending'
        };
        
        // Determine if it's income or expense based on amount
        if (!transaction.type) {
            transaction.type = transaction.amount > 0 ? 'income' : 'expense';
        }
        
        return transaction;
    }
    
    determineTransactionType(row, mapping) {
        if (mapping.type && row[mapping.type]) {
            const type = row[mapping.type].toLowerCase();
            if (type.includes('credit') || type.includes('deposit')) return 'income';
            if (type.includes('debit') || type.includes('payment')) return 'expense';
        }
        
        return null;
    }
    
    // Validate CSV data
    validateCSVData(data) {
        const errors = [];
        const requiredFields = ['date', 'description', 'amount'];
        
        data.forEach((row, index) => {
            // Check required fields
            requiredFields.forEach(field => {
                if (!row[field] && row[field] !== 0) {
                    errors.push(`Row ${index + 1}: Missing required field "${field}"`);
                }
            });
            
            // Validate date
            if (row.date && !this.isDate(row.date)) {
                errors.push(`Row ${index + 1}: Invalid date format "${row.date}"`);
            }
            
            // Validate amount
            if (row.amount && isNaN(parseFloat(row.amount))) {
                errors.push(`Row ${index + 1}: Invalid amount "${row.amount}"`);
            }
        });
        
        return {
            isValid: errors.length === 0,
            errors,
            totalRows: data.length,
            validRows: data.length - errors.length
        };
    }
}

// Export CSVParser
window.CSVParser = CSVParser;