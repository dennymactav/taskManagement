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
