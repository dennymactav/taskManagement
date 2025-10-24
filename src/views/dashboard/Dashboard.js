import React, { useEffect, useState } from 'react'
import classNames from 'classnames'
import AutoCompleteSearch from './AutoCompleteSearch'
import DataTable from 'react-data-table-component'
import { useSelector, useDispatch } from "react-redux";
import { insert, updateData, remove } from "../../redux/userslide";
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
  CFormCheck,
  CFormTextarea,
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
import Swal from 'sweetalert2';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

//import React, { useEffect, useState } from 'react';



const Dashboard = () => {
  //const [posts, setPosts] = useState([]);
  // const posts = useSelector((state) => state.data.items);
  const posts = useSelector((state) => {
    console.log(state?.data.items); // <- see the structure
    return state.data?.items || [];
  });

  //const posts = useSelector(state => state.data?.items||[]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [editItem, setEditItem] = useState(null)
  const [addItem, setAddItem] = useState({ title: '', desc: '' })
  const [start_task, setStartTask] = useState(null)
  const [end_task, setEndTask] = useState(null)
  const today = new Date().toISOString().split("T")[0];
  const [validated, setValidated] = useState(false);
  const dispatch = useDispatch();
  const [errors, setErrors] = useState({
    title: false,
    desc: false,
    start_task: false,
    end_task:false,
    pic:false
  });


  const [showModalA, setShowModalA] = useState(false);
  const url = 'http://127.0.0.1:8000/api';





  const handleSelectItem = (item) => {
    setFiltered(posts.filter((d) => d.nama_barang === item.nama_barang))
  }







  axios.defaults.baseURL = 'http://127.0.0.1:8000';
  axios.defaults.withCredentials = true;


  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
  const handlePost = async () => {
    // await axios.get('/sanctum/csrf-cookie');

    const res = await axios.post('/api/edit_product', editItem);
    //await fetchData();
    //editItem.stok=98;
    // console.log('Post response:', res.data);
  };



  const handleAdd = async () => {
    // await axios.get('/sanctum/csrf-cookie');




    // const res=  await axios.post('/api/add_product', addItem);
    //await fetchData();
    //editItem.stok=98;
    // console.log('Post response:', res.data);
  };




  useEffect(() => {

    //fetchData();
  }, []);

  const [input, setInput] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filtered, setFiltered] = useState(posts)





  const filteredItems = posts.filter(item =>

    item.title.toLowerCase().includes(filterText.toLowerCase()) ||
    item.desc.toLowerCase().includes(filterText.toLowerCase())
  )


  const calculateDuration = (endDate) => {
    if (!endDate) return "-";

    const end = new Date(endDate);
    const now = new Date();
    const diffMs = end - now;
 
    if (diffMs < 0) return "Waktu Habis";

    const days = Math.floor(diffMs / (1000 * 3600 * 24));
if (days == 0) return "Deadline hari ini";

    return `${days} Hari `;
  };




  const columns = [
    { name: 'Title', selector: row => row.title, sortable: true },
    { name: 'Deskripsi', selector: row => row.desc, sortable: true },
       { name: 'PIC', selector: row => row.pic, sortable: true },
  
    { name: 'Start Date', selector: row => row.start_task, sortable: true },
   
    { name: 'Sisa waktu', selector: row => calculateDuration(row.end_task), sortable: true },


    { name: 'End Date', selector: row => row.start_task, sortable: true },


    {
      name: 'status',
      cell: (row) =>
      (
        <input
          type="checkbox"
          checked={row.status}
          onChange={(e) =>
            dispatch(updateData({ id: row.id, status: e.target.checked }))
          }
        />
      ),
      // ignoreRowClick: true,
      //  allowOverflow: true,
      button: true,
    },

    {
      name: 'Delete',
      cell: (row) =>
      (
        <CButton size="sm" color="danger" onClick={() => dispatch(remove(row.id))}>
          Delete Data
        </CButton>
      ),
      export: false,

      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ]


  const openEditModal = (item) => {
    setEditItem({ ...item }) // make a copy to edit
  }

  const deleteData = (item) => { }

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




  const exportPDF = () => {
    const doc = new jsPDF();

    // 1. Extract column headers
    const excludeKeys = ['Delete'];
    const tableColumn = columns.filter(col => !excludeKeys.includes(col.name)).map(col => col.name);

    // 2. Map data rows
    const tableRows = filteredItems.map(item =>
      columns.filter(col => !excludeKeys.includes(col.name)).map(col => {
        const selector = col.selector;
        if (col.name === 'status') {
          return item.status ? 'Done' : 'Not Done'; // Or 'Yes' / 'No'
        }
        return typeof selector === 'function' ? selector(item) : item[col.selector];
      })
    );

    // 3. Add title
    doc.text('Task Progress', 14, 15);

    // 4. Create table
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [22, 160, 133] },
    });

    // 5. Save the PDF
    doc.save('reportTask.pdf');
  };


  const submit = (e) => {

    const isEmpty = Object.values(addItem).some(
      (value) => value === "" || value === null || value === undefined
    );
     const newErr = {};
    e.preventDefault();
let hasError = false;
    Object.keys(addItem).forEach((key) => {
    if (addItem[key].trim() === "") {
      newErr[key] = true;
      hasError = true;
    } else {
      newErr[key] = false;
    } 
  });
  setErrors(newErr);
    if (!addItem) return;
    if (isEmpty) {
      Swal.fire({
        icon: "error",        // 🔴 error type
        title: "Oops...",
        text: "check your input",
        timer: 2000,
        showConfirmButton: false,
      });
      setValidated(true);
      return
    }

    dispatch(insert(addItem));
    setAddItem({ title: '', desc: '' }); // Reset 
    setValidated(false);
    closeEditModalA();
    Swal.fire({
      icon: 'success',
      title: 'Success!',
      text: 'Your data has been saved.',
      timer: 2000,
      showConfirmButton: false,
    });


  };
  const handleInputChangeAdd = (e) => {
    const { name, value } = e.target
    setAddItem((prev) => ({ ...prev, [name]: value }))
     setErrors((prev) => ({ ...prev, [name]: false }));
  }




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
      {/* <WidgetsDropdown className="mb-4" /> */}

      <CModal visible={!!showModalA} onClose={closeEditModalA}>
        <CModalHeader>
          <CModalTitle>Add Item</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm className="needs-validation" noValidate onSubmit={submit}></CForm>
          <CForm>

            <CFormInput
              label="Title"
              style={{
                border: errors.title ? "2px solid red" : "1px solid #ccc",
                borderRadius: "4px",
                padding: "6px",
              }}
              value={addItem.title}
              name="title"
              onChange={handleInputChangeAdd}
              required
              className="mb-3"
            />

              <CFormInput
              label="PIC"
              style={{
                border: errors.pic ? "2px solid red" : "1px solid #ccc",
                borderRadius: "4px",
                padding: "6px",
              }}
              value={addItem.pic}
              name="pic"
              onChange={handleInputChangeAdd}
              required
              className="mb-3"
            />
            <CFormInput
              type="date"
              label="Start Task"
              style={{
                border: errors.start_task ? "2px solid red" : "1px solid #ccc",
                borderRadius: "4px",
                padding: "6px",
              }}
              value={addItem.start_task}
              name="start_task"
              min={today}
              onChange={handleInputChangeAdd}
              required
              className="mb-3"
            />

            <CFormInput
              type="date"
              label="Deadline Task"
              style={{
                border: errors.start_task_task? "2px solid red" : "1px solid #ccc",
                borderRadius: "4px",
                padding: "6px",
              }}
              value={addItem.end_task}
              name="end_task"
              min={today}
              onChange={handleInputChangeAdd}
              required
              className="mb-3"
            />

            <CFormTextarea
              label="Description"
              value={addItem.desc}
              required

              style={{
                border: errors.desc ? "2px solid red" : "1px solid #ccc",
                borderRadius: "4px",
                padding: "6px",
              }}

              name="desc"
              onChange={handleInputChangeAdd}
              className="mb-3"
            />


          </CForm>

        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={closeEditModalA}>
            Cancel
          </CButton>
          <CButton type="submit" color="primary" onClick={submit}>
            Save Changes
          </CButton>
        </CModalFooter>
      </CModal>




      <CCardBody>
        <h3> Tabel Task Management </h3>

        <input
          type="text"
          placeholder="Search ..."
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


        <CButton size="l" color="warning" onClick={() => exportPDF()} style={{ marginLeft: '2%' }} >
          Download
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

      <br />

      {/* <WidgetsBrand className="mb-4" withCharts data={posts}  /> */}

    </>
  )
}

export default Dashboard
