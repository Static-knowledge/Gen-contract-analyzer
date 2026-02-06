import React, { useState } from 'react'

const UploadCard = () => {
    const [dragActive, setDragActive] = useState(false)
    const [uploading, setUploading] = useState(false)

    const handleDrag = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files[0])
        }
    }

    const handleChange = (e) => {
        e.preventDefault()
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files[0])
        }
    }

    const handleFiles = (file) => {
        setUploading(true)
        // Simulate upload
        setTimeout(() => {
            setUploading(false)
            alert(`Uploaded ${file.name}`)
        }, 1500)
    }

    return (
        <div className="flex flex-col gap-4">
            <div
                className={`group relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all cursor-pointer ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-blue-500'
                    }`}
                style={{
                    borderColor: dragActive ? 'var(--color-accent)' : 'var(--color-border)',
                    backgroundColor: dragActive ? 'rgba(37, 99, 235, 0.05)' : 'rgba(248, 250, 252, 0.5)'
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <div className={`p-4 rounded-full mb-4 transition-transform duration-300 ${dragActive ? 'scale-110' : 'group-hover:scale-110'}`} style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)' }}>
                        <span className="material-symbols-outlined text-4xl" style={{ fontSize: '48px', color: 'var(--color-accent)' }}>cloud_upload</span>
                    </div>
                    <p className="mb-2 text-sm text-slate-600">
                        <span className="font-semibold" style={{ color: 'var(--color-accent)' }}>Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-slate-500">PDF, DOCX, or TXT (Max. 10MB)</p>
                </div>
                <input className="hidden" id="dropzone-file" type="file" onChange={handleChange} style={{ display: 'none' }} />
                <label htmlFor="dropzone-file" className="absolute inset-0 cursor-pointer"></label>
            </div>

            {uploading && <div className="text-center text-sm text-blue-600">Uploading and Analyzing...</div>}
        </div>
    )
}

export default UploadCard
