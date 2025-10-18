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

const Dashboard = () => {
const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
   const [visible, setVisible] = useState(false);
const [filterText, setFilterText] = useState('');
const [editItem, setEditItem] = useState(null)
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
  const handlePost = async () => {
   // await axios.get('/sanctum/csrf-cookie');

  const res=  await axios.post('/api/edit_product', editItem);
  await fetchData();
  //editItem.stok=98;
 // console.log('Post response:', res.data);
  };



   const handleAdd = async () => {
   // await axios.get('/sanctum/csrf-cookie');

  const res=  await axios.post('/api/add_product', addItem);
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
      name: 'Actions',
      cell: (row) =>
         (
          <CButton size="sm" color="warning" onClick={() => openEditModal(row)}>
            Update Data
          </CButton>
        ) ,
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },

    {
      name: 'Delete',
      cell: (row) =>
         (
          <CButton size="sm" color="danger" onClick={() => handleDelete(row.no)}>
            Delete Data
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

  const deleteData =(item)=>{}

  const closeEditModal = () => {
    setEditItem(null)
  }

   const closeEditModalA = () => {
  setShowModalA(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditItem((prev) => ({ ...prev, [name]: value }))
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
    handlePost()
    closeEditModal()
  }


  const handleAddData = () => {
    // setEditItem((prevItems) =>
    //   prevItems.map((item) => (item.id === editItem.id ? editItem : item))
    // )
    handleAdd()
    closeEditModalA()
  }




  

   




  

  //return <div>Check the console for data</div>;



  


  

 
  return (
    <>
      <WidgetsDropdown className="mb-4" />

      <CModal visible={!!showModalA} onClose={closeEditModalA}>
        <CModalHeader>
          <CModalTitle>Add Item</CModalTitle>
        </CModalHeader>
        <CModalBody>
         
            <CForm>

               <CFormInput
                label="No"
                name="no"
                onChange={handleInputChangeAdd}
                className="mb-3"
              />
              <CFormInput
                label="Name"
                name="nama_barang"
                onChange={handleInputChangeAdd}
                className="mb-3"
              />
              <CFormInput
                label="SKU"
                name="sku"
                onChange={handleInputChangeAdd}
              />

              <CFormInput
               type="number"
                min={1}
                label="Stok"
                name="stok"
                onChange={handleInputChangeAdd}
                className="mb-3"
              />

                <CFormInput
                label="lokasi rak"
                name="lokasi_rak"
                
                onChange={handleInputChangeAdd}
                className="mb-3"
              />
            </CForm>
          
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={closeEditModalA}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={handleAddData}>
            Save Changes
          </CButton>
        </CModalFooter>
      </CModal>



       <CModal visible={!!editItem} onClose={closeEditModal}>
        <CModalHeader>
          <CModalTitle>Edit Item</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {editItem && (
            <CForm>
              <CFormInput
                label="Name"
                name="nama_barang"
                value={editItem.nama_barang}
                
                onChange={handleInputChange}
                className="mb-3"
              />
              <CFormInput
                label="SKU"
                name="sku"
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
                name="lokasi_rak"
                   value={editItem.lokasi_rak}
             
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

       <CButton size="sm" color="success" onClick={() => setShowModalA(true)}>
            Add Data
          </CButton>

       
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
      <CCard className="mb-4">
        <CCardBody>
               
          <CRow>
            <CCol sm={5}>
              <h4 id="traffic" className="card-title mb-0">
                Traffic Stok Barang Bulan
              </h4>
              <div className="small text-body-secondary">January - November 2025</div>
            </CCol>
            <CCol sm={7} className="d-none d-md-block">
              <CButton color="primary" className="float-end">
                <CIcon icon={cilCloudDownload} />
              </CButton>
              <CButtonGroup className="float-end me-3">
                {['Day', 'Month', 'Year'].map((value) => (
                  <CButton
                    color="outline-secondary"
                    key={value}
                    className="mx-0"
                    active={value === 'Month'}
                  >
                    {value}
                  </CButton>
                ))}
              </CButtonGroup>
            </CCol>
          </CRow>

          <MainChart />
        </CCardBody>

      </CCard>
      {/* <WidgetsBrand className="mb-4" withCharts data={posts}  /> */}
      <CRow>
        <CCol xs>
          <CCard className="mb-4">
            <CCardHeader>Traffic {' & '} Sales</CCardHeader>
            <CCardBody>

              <br />

          
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Dashboard
