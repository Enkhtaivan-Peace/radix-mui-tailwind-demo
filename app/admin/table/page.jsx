'use client'
import React from 'react'
import BasicTable from '../@components/adminTable/BasicTable'
import { Container, Typography } from '@mui/material'
import DenseTable from '../@components/adminTable/DenseTable'
import DataTable from '../@components/adminTable/DataTable'
import EnhancedTable from '../@components/adminTable/EnhancedTable'

function AdminTablePage() {
  return (
    <Container maxWidth="lg">
        <Typography variant='h3'>Basic Table</Typography>
        <BasicTable />
        <Typography variant='myCustomVariant'>Dense table</Typography>
        <DenseTable />
        <Typography>Datagrid table</Typography>
        <DataTable />
        <Typography>Enhanced table</Typography>
        <EnhancedTable />
    </Container>
  )
}

export default AdminTablePage