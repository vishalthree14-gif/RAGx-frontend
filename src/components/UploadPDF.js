import React, { useState } from "react";
import API from "../api";


const UploadPDF = ({ onUploaded }) => {

    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");

    const handleUpload = async () => {
        if(!file) return alert("Please select a PDF file");
        setUploading(true);

        const formData = new FormData();
        formData.append("pdf", file);

        try{
            const res = await API.post("/pdf/upload", formData, {
                headers: {"Content-Type": "multipart/form-data"},
            });

            setMessage(`Uploaded: ${res.data.originalName}`);
            onUploaded(res.data.id);
        }
        catch(err){
            console.error(err);
            setMessage("Upload Failed");
        }
        finally{
            setUploading(false);
        }
    };

    return(

        <div className="upload-section">
        
            <h3>Upload PDF</h3>
            <input
                type="file"
                accept="application/pdf"
                onChange={(e)=> setFile(e.target.files[0])}
            />

            <button onClick={handleUpload} disabled={uploading}>
                {uploading ? "Uploading....":"Upload"}
            </button>
            
            <p>{message}</p>
        </div> 
    )
}
export default UploadPDF;
