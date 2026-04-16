"use client";

import bookService, { BookType } from "@/services/book/book.service";
import { useState, useEffect } from "react";

// Antd
import { Table, Input, Button, Modal } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";

export default function BookList() {
  const thongTinSV = {
    fullName: "Bùi Nguyễn Hoài Thiên Ân",
    studentId: "124000772",
  };

  const [bookData, setBookData] = useState<BookType[]>([]);

  const [modalUpdate, setModalUpdate] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  const [selectedBook, setSelectedBook] = useState<BookType | null>(null);

  const [bookName, setBookName] = useState("");
  const [bookCover, setBookCover] = useState("");
  const [bookDescription, setBookDescription] = useState("");
  const [bookPrice, setBookPrice] = useState("");
  const [bookGenre, setBookGenre] = useState("");

  const resetForm = () => {
    setBookName("");
    setBookCover("");
    setBookDescription("");
    setBookPrice("");
    setBookGenre("");
    setSelectedBook(null);
  };

  const fetchBookData = async () => {
    const data = await bookService.getAllBooks();
    setBookData(data);
  };

  useEffect(() => {
    fetchBookData();
  }, []);

  const openUpdateModal = (book: BookType | null) => {
    if (book) {
      // Sửa
      setSelectedBook(book);

      setBookName(book.bookName);
      setBookCover(book.bookCover);
      setBookDescription(book.bookDescription);
      setBookPrice(book.bookPrice);
      setBookGenre(book.bookGenre);
    } else {
      // Thêm
      resetForm();
    }

    setModalUpdate(true);
  };

  const closeUpdateModal = () => {
    setModalUpdate(false);
    resetForm();
  };

  const openDeleteModal = (book: BookType) => {
    setSelectedBook(book);
    setDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setDeleteModal(false);
    setSelectedBook(null);
  };

  const handleSave = async () => {
    const newBook = {
      bookName,
      bookCover,
      bookDescription,
      bookPrice,
      bookGenre,
    };

    if (selectedBook) {
      await bookService.updateBook(selectedBook.bookId, newBook);
      Modal.success({ content: "Cập nhật thành công!" });
    } else {
      await bookService.addBook(newBook);
      Modal.success({ content: "Thêm thành công!" });
    }

    closeUpdateModal();
    fetchBookData();
  };

  const handleDelete = async () => {
    if (!selectedBook) return;

    await bookService.deleteBook(selectedBook.bookId);

    Modal.success({ content: "Xóa thành công!" });

    closeDeleteModal();
    fetchBookData();
  };

  const columns = [
{ title: "Book ID", dataIndex: "bookId", key: "bookId" },
    { title: "Tên sách", dataIndex: "bookName", key: "bookName" },

    {
      title: "Ảnh bìa",
      dataIndex: "bookCover",
      key: "bookCover",
      render: (url: string) => (
        <img
          src={url}
          alt="cover"
          style={{
            width: 70,
            height: 70,
            objectFit: "cover",
            borderRadius: 6,
            border: "1px solid #ddd",
          }}
        />
      ),
    },

    { title: "Mô tả", dataIndex: "bookDescription", key: "bookDescription", ellipsis: true },
    { title: "Giá", dataIndex: "bookPrice", key: "bookPrice" },
    { title: "Thể loại", dataIndex: "bookGenre", key: "bookGenre" },

    {
      title: "Chức năng",
      key: "actions",
      width: 200,
      render: (item: BookType) => (
        <div className="flex gap-2">
          <Button
            type="primary"
            ghost
            icon={<EditOutlined />}
            onClick={() => openUpdateModal(item)}
          >
            Sửa
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => openDeleteModal(item)}>
            Xóa
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-3">
      {/* Header */}
      <div className="bg-white border rounded-lg p-6 mb-6 shadow-sm flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-2">THI GIỮA KỲ</h2>
          <div className="flex gap-4">
            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm border-blue-100">
              Họ tên: {thongTinSV.fullName}
            </span>
            <span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-full text-sm border-purple-100">
              MSSV: {thongTinSV.studentId}
            </span>
          </div>
        </div>

        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => openUpdateModal(null)}>
          Thêm sách mới
        </Button>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
        <Table dataSource={bookData} columns={columns} rowKey="bookId" pagination={{ pageSize: 5 }} />
      </div>

      {/* Modal Thêm / Sửa */}
      <Modal
        title={selectedBook ? "Cập nhật sách" : "Thêm sách mới"}
        open={modalUpdate}
        onCancel={closeUpdateModal}
        onOk={handleSave}
        okText="Lưu dữ liệu"
        cancelText="Hủy"
        centered
      >
        <div className="space-y-4 mt-4">
          <div>
            <label className="font-bold">Tên sách</label>
            <Input value={bookName} onChange={(e) => setBookName(e.target.value)} />
          </div>

          <div>
            <label className="font-bold">Ảnh bìa</label>
<Input value={bookCover} onChange={(e) => setBookCover(e.target.value)} />
          </div>

          <div>
            <label className="font-bold">Thể loại</label>
            <Input value={bookGenre} onChange={(e) => setBookGenre(e.target.value)} />
          </div>

          <div>
            <label className="font-bold">Mô tả</label>
            <Input.TextArea rows={3} value={bookDescription} onChange={(e) => setBookDescription(e.target.value)} />
          </div>

          <div>
            <label className="font-bold">Giá bán</label>
            <Input value={bookPrice} type="number" onChange={(e) => setBookPrice(e.target.value)} />
          </div>
        </div>
      </Modal>

      {/* Modal Xóa */}
      <Modal
        open={deleteModal}
        onCancel={closeDeleteModal}
        onOk={handleDelete}
        okText="Xóa"
        okButtonProps={{ danger: true }}
        cancelText="Hủy"
        centered
      >
        <div className="text-center p-4 text-red-500">
          <ExclamationCircleOutlined className="text-5xl mb-4" />
          <h3 className="text-xl font-bold">Xác nhận xóa</h3>
          <p>Quyển sách sẽ bị xóa khỏi hệ thống.</p>
        </div>
      </Modal>
    </div>
  );
}