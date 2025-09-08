import React, { useState } from 'react'
import {SaveOutlined} from '@ant-design/icons'

interface NoteForm{
    addNote:string;
}

export default function NoteForm({addNote} : NoteForm) {
    const [note,setNote]=useState<string>("");
    const [check,setCheck]=useState<string>("a");

    const handleSubmit=(e: React.FormEvent)=>{
        e.preventDefault();
        setCheck(note)
        if(note.trim()){
            addNote(note);
            setNote("");
        }
    }

  return (
    <div className='bg-[#ffc53d] rounded-t-[10px] p-3'>
      <form onSubmit={handleSubmit}>
        <div className='flex justify-between text-black mt-3 mb-3'>
            <h1 className='font-medium text-2xl'>STICKY NOTE</h1>
            <button className='font-normal text-2xl' type="submit"><SaveOutlined /></button>
        </div>
        <div>
            <input type="text" value={note} onChange={(e)=>setNote(e.target.value)} className='w-[100%] bg-[#333333] rounded-[7px] h-[80px] ' />
            {check.length===0 ? (
                <div className='p-3 text-center w-[100%]'>
                    <p className='font-bold text-[21px] text-[#fb2f36] w-[100%]' >Nội dung ghi chú không được bỏ trống</p>
                </div>
            ): ""}
        </div>
        
      </form>
    </div>
  )
}