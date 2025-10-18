import React , { useEffect,useState } from 'react'
import classNames from 'classnames'
import AutoCompleteSearch from './AutoCompleteSearch'
import DataTable from 'react-data-table-component'
import axios from 'axios';

import {
  CAvatar,
  CButton,
  CButtonGroup,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  
  CFormInput,
  CListGroup,
  CListGroupItem,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CForm,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cibCcAmex,
  cibCcApplePay,
  cibCcMastercard,
  cibCcPaypal,
  cibCcStripe,
  cibCcVisa,
  cibGoogle,
  cibFacebook,
  cibLinkedin,
  cifBr,
  cifEs,
  cifFr,
  cifIn,
  cifPl,
  cifUs,
  cibTwitter,
  cilCloudDownload,
  cilPeople,
  cilUser,
  cilUserFemale,
} from '@coreui/icons'

import avatar1 from 'src/assets/images/avatars/1.jpg'
import avatar2 from 'src/assets/images/avatars/2.jpg'
import avatar3 from 'src/assets/images/avatars/3.jpg'
import avatar4 from 'src/assets/images/avatars/4.jpg'
import avatar5 from 'src/assets/images/avatars/5.jpg'
import avatar6 from 'src/assets/images/avatars/6.jpg'

import WidgetsBrand from '../widgets/WidgetsBrand'
import WidgetsDropdown from '../widgets/WidgetsDropdown'
import MainChart from './MainChart'

//import React, { useEffect, useState } from 'react';

const Transaction = () => {
const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
   const [visible, setVisible] = useState(false);
const [filterText, setFilterText] = useState('');
const [editItem, setEditItem] = useState(null)
const [stockIn, setStockIn] = useState(null)
const [stockOut, setStock] = useState(null)
const [currentStock, setCurrentStock] = useState(0)

const [isStokInvalid, setinValid] = useState(false)


const [addItem, setAddItem] = useState(null)

const [showModalA, setShowModalA] = useState(false);
const url ='http://127.0.0.1:8000/api';

 
  
   

   const handleSelectItem = (item) => {
    setFiltered(posts.filter((d) => d.nama_barang === item.nama_barang))
  }


  const fetchData = async () => {
      await axios.get('/sanctum/csrf-cookie');
   
      const token = 'your-access-token-here'; // Usually from login or localStorage

      try {
        const response = await fetch(url+'/product', {
          method: 'GET',


          // headers: {
          //   'Content-Type': 'application/json',
          //   'Authorization': `Bearer ${token}`
          // }
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        console.log(JSON.stringify(data));
        setPosts(data);
        setLoading(false);
      } catch (error) {
        console.error('Fetch error:', error);
      }
    };


  axios.defaults.baseURL = 'http://127.0.0.1:8000';
axios.defaults.withCredentials = true;

 
const csrfToken= document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
  const sotckIn = async () => {
   // await axios.get('/sanctum/csrf-cookie');

  const res=  await axios.post('/api/stockIn', editItem);
  await fetchData();
  //editItem.stok=98;
 // console.log('Post response:', res.data);
  };



   const handleStockOut = async () => {
   // await axios.get('/sanctum/csrf-cookie');

  const res=  await axios.post('/api/stockOut', stockOut);
  await fetchData();
  //editItem.stok=98;
 // console.log('Post response:', res.data);
  };


  

 useEffect(() => {
    
    fetchData();
  }, []);

  const [input, setInput] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
 const [filtered, setFiltered] = useState(posts)

  const filteredSuggestions = posts.filter((item) =>
    item.nama_barang.toLowerCase().includes(input.toLowerCase())
  )



  const filteredItems = posts.filter(item =>
    item.nama_barang.toLowerCase().includes(filterText.toLowerCase()) ||
    item.sku.toLowerCase().includes(filterText.toLowerCase()) ||
    item.lokasi_rak.toLowerCase().includes(filterText.toLowerCase())
  )


  
  const columns = [
  { name: 'SKU', selector: row => row.sku, sortable: true },
  { name: 'No', selector: row => row.no, sortable: true },
  { name: 'Nama Barang', selector: row => row.nama_barang, sortable: true },
  { name: 'Stok', selector: row => row.stok, sortable: true },
  { name: 'Lokasi Rak', selector: row => row.lokasi_rak, sortable: true },
  {
      name: 'Stock In',
      cell: (row) =>
         (
          <CButton size="sm" color="warning" onClick={() => openEditModal(row)}>
           Stok In
          </CButton>
        ) ,
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },

    {
      name: 'Stock Out',
      cell: (row) =>
         (
          <CButton size="sm" color="danger" onClick={() => openEditStockModal(row)}>
            Stock Out
          </CButton>
        ) ,
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
]
  

  const openEditModal = (item) => {
    setEditItem({ ...item }) // make a copy to edit
  }

  const openEditStockModal = (item) => {
    setStock({ ...item }) // make a copy to edit
    setCurrentStock(item.stok) 
  }


  const deleteData =(item)=>{}

  const closeEditModal = () => {
    setEditItem(null)
  }

    const closeEditModalStock = () => {
    setStock(null)
  }

   const closeEditModalA = () => {
  setShowModalA(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditItem((prev) => ({ ...prev, [name]: value }))
  }


  const handleInputStock = (e) => {
    const { name, value } = e.target


    if (name === 'stok') {
      const numericValue = parseInt(value)
    if (numericValue > currentStock) {
      setinValid(true)
      return
    } else {
      setinValid(false)
    }
  }
    setStock((prev) => ({ ...prev, [name]: value }))
  }



   const handleInputChangeAdd = (e) => {
    const { name, value } = e.target
    setAddItem((prev) => ({ ...prev, [name]: value }))
  }


  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`${url}/products/del/${id}`);
      console.log('Delete successful:', response.data);
      await fetchData();
      // You can update state here or show a success message
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleSave = () => {
    // setEditItem((prevItems) =>
    //   prevItems.map((item) => (item.id === editItem.id ? editItem : item))
    // )
    sotckIn()
    closeEditModal()
  }


  const handleStockOutData = () => {
    // setEditItem((prevItems) =>
    //   prevItems.map((item) => (item.id === editItem.id ? editItem : item))
    // )
    handleStockOut()
    
    closeEditModalStock()
  }




  

   




  

  //return <div>Check the console for data</div>;



  


  

 
  return (
    <>
   
         <CModal visible={!!stockOut} onClose={closeEditModalStock}>
        <CModalHeader>
          <CModalTitle>Stok Barang Keluar</CModalTitle>
        </CModalHeader>
        <CModalBody>
         
 {stockOut && (
            <CForm>
              <CFormInput
                label="Name"
                name="nama_barang"
                readOnly
                value={stockOut.nama_barang}
                
                onChange={handleInputStock}
                className="mb-3"
              />
              <CFormInput
                label="SKU"
                name="sku"
                readOnly
                value={stockOut.sku}
                
                onChange={handleInputStock}
              />

              <CFormInput
               type="number"
                min={1}
                label="Stok"
                name="stok"
                style={isStokInvalid ? { borderColor: 'red', color: 'red' } : {}}
            
                value={stockOut.stok}
                onChange={handleInputStock}
                className="mb-3"
              />
              {isStokInvalid ?? (
              <div className="invalid-feedback">
                Stok cannot be more than {currentStock}
              </div>
            )}

                <CFormInput
                label="lokasi rak"
                readOnly
                name="lokasi_rak"
                onChange={handleInputStock}
                className="mb-3"
              />
            </CForm>
          )}
          
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={closeEditModalStock}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={handleStockOutData}>
            Save Changes
          </CButton>
        </CModalFooter>
      </CModal>





       <CModal visible={!!editItem} onClose={closeEditModal}>
        <CModalHeader>
          <CModalTitle>stockIn</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {editItem && (
            <CForm>
              <CFormInput
                label="Name"
                name="nama_barang"
                readOnly
                value={editItem.nama_barang}
                
                onChange={handleInputChange}
                className="mb-3"
              />
              <CFormInput
                label="SKU"
                name="sku"
                readOnly
                value={editItem.sku}
                
                onChange={handleInputChange}
              />

              <CFormInput
               type="number"
                min={1}
                label="Stok"
                name="stok"
                value={editItem.stok}
                onChange={handleInputChange}
                className="mb-3"
              />

                <CFormInput
                label="lokasi rak"
                readOnly
                name="lokasi_rak"
                onChange={handleInputChange}
                className="mb-3"
              />
            </CForm>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={closeEditModal}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={handleSave}>
            Save Changes
          </CButton>
        </CModalFooter>
      </CModal>
     
        <CCardBody>
          <h3> Tabel Stok product </h3>
       
 <input
        type="text"
        placeholder="Search by name, SKU or location..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        style={{
          marginBottom: '10px',
          padding: '8px',
          width: '50%',
          borderRadius: '4px',
          border: '1px solid #ccc'
        }}
      />

       
       
       <DataTable
        columns={columns}
        data={filteredItems}
        
        pagination
        highlightOnHover
        responsive
        striped
      />
                </CCardBody>
      
              <br/>

     
    </>
  )
}

export default Transaction
