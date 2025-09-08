import { useState } from 'react';
import type { Note } from './Note';
import { DeleteOutlined } from '@ant-design/icons';
import { Modal } from 'antd';

interface NoteItemProps{
    note:Note;
    deleteNote: (id: number) => void;
}

export default function NoteItem({note, deleteNote} : NoteItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div className='p-1'>
      <div className='p-3 bg-[#333333] rounded-[3px] border-t-2 border-[#ffc53d]'>
      <div className="flex gap-2 justify-between ">
        <span className='font-medium'> {note.note} </span>
        <button onClick={showModal} className="text-white font-medium"><DeleteOutlined /></button>
        <Modal
        title="⚠️ Xóa note"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={() => deleteNote(note.id)}
        onCancel={handleCancel}
        >
        <p>Bạn có muốn xóa note này không?</p>
      </Modal>
      </div>
    </div>
    </div>
  )
}