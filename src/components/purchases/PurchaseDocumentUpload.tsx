import { X, UploadCloud, File, Image as ImageIcon, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { uploadPurchaseDocument } from '../../services/purchaseService';

export default function PurchaseDocumentUpload({ isOpen, onClose, data }: any) {
  if (!isOpen) return null;

  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleDrag = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
       // Future API: Handle file array from e.dataTransfer.files
       setIsUploading(true);
       await uploadPurchaseDocument(data.poNumber, e.dataTransfer.files[0]);
       setIsUploading(false);
    }
  };

  const handleFileChange = async (e: any) => {
    if (e.target.files && e.target.files[0]) {
       setIsUploading(true);
       await uploadPurchaseDocument(data.poNumber, e.target.files[0]);
       setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Upload Documents</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
           <div className="flex items-center justify-between mb-2">
             <span className="text-sm text-gray-500">Purchase Order</span>
             <span className="text-sm font-semibold text-gray-900">{data?.poNumber}</span>
           </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Document Category <span className="text-red-500">*</span></label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 bg-white outline-none text-sm">
              <option>Vendor Invoice</option>
              <option>Purchase Bill</option>
              <option>Delivery Challan</option>
              <option>Payment Receipt</option>
            </select>
          </div>

          <div
            className={`w-full p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer relative ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              onChange={handleFileChange} 
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4 transition-transform group-hover:scale-110">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-gray-900 text-center">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-500 mt-1 text-center font-medium">PDF, JPG, or PNG (max. 10MB)</p>
            
            {isUploading && (
               <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-xl">
                 <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
               </div>
            )}
          </div>

          {/* Uploaded List Placeholder */}
          <div>
             <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Recently Uploaded Files</h4>
             <ul className="space-y-3">
               <li className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50 group hover:border-blue-300 transition-colors">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-white rounded shadow-sm border border-gray-200 text-red-500">
                     <File className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">invoice_techsupplies_v1.pdf</p>
                     <p className="text-xs text-gray-500">1.2 MB • Vendor Invoice</p>
                   </div>
                 </div>
                 <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100">
                   <Trash2 className="h-4 w-4" />
                 </button>
               </li>
             </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
