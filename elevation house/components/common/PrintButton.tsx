'use client';

import { FiPrinter } from 'react-icons/fi';

interface Props {
  elementId?: string;
  title?: string;
}

export default function PrintButton({ elementId, title = 'House Plan' }: Props) {
  const handlePrint = () => {
    if (elementId) {
      const element = document.getElementById(elementId);
      if (element) {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>${title}</title>
                <style>
                  body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
                  img { max-width: 100%; height: auto; }
                  @media print {
                    body { margin: 0; }
                    @page { margin: 0.5cm; }
                  }
                </style>
              </head>
              <body>
                ${element.innerHTML}
              </body>
            </html>
          `);
          printWindow.document.close();
          printWindow.focus();
          setTimeout(() => {
            printWindow.print();
            printWindow.close();
          }, 250);
        }
      }
    } else {
      window.print();
    }
  };

  return (
    <button
      onClick={handlePrint}
      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent-orange to-accent-yellow text-white rounded-lg hover:from-accent-orange/90 hover:to-accent-yellow/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
      title="Print"
    >
      <FiPrinter size={18} />
      <span>Print</span>
    </button>
  );
}

