import React, { useState } from 'react'
import {
  CFormInput,
  CForm,
  CFormGroup,
  CListGroup,
  CListGroupItem,
} from '@coreui/react'

const AutoCompleteSearch = ({ data, onSelect }) => {
  const [input, setInput] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const filteredSuggestions = data.filter((item) =>
    item.nama_barang.toLowerCase().includes(input.toLowerCase())
  )

  const handleSelect = (item) => {
    setInput(item.nama_barang)
    setShowSuggestions(false)
    onSelect(item) // Call parent function (e.g., to filter table)
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* 🔍 CoreUI Search Input */}
      <CForm className="mb-2">
        <CFormGroup>
          <CFormInput
            type="text"
            placeholder="Search Nama Barang..."
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
          />
        </CFormGroup>
      </CForm>

      {/* 🔽 Suggestions Dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <CListGroup style={{
          position: 'absolute',
          width: '100%',
          zIndex: 999,
          maxHeight: '200px',
          overflowY: 'auto',
        }}>
          {filteredSuggestions.map((item, index) => (
            <CListGroupItem
              key={index}
              style={{ cursor: 'pointer' }}
              onClick={() => handleSelect(item)}
            >
              {item.nama_barang}
            </CListGroupItem>
          ))}
        </CListGroup>
      )}
    </div>
  )
}

export default AutoCompleteSearch
