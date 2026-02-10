import { Table, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

const Data = () => {
  return (
    <div>
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell><strong>NAME</strong></TableCell>
                        <TableCell><strong>AGE</strong></TableCell>
                        <TableCell><strong>CLUB</strong></TableCell>
                    </TableRow>
                    <TableRow>
                    <TableCell>Messi</TableCell>
                    <TableCell>36</TableCell>
                    <TableCell>PSG</TableCell><br /><br />
                    </TableRow>
                    <TableRow>
                    <TableCell>Di Maria </TableCell>
                    <TableCell>35</TableCell>
                    <TableCell>PSG</TableCell>
                    </TableRow>
                    <TableRow>
                    <TableCell>Alvarez</TableCell>
                    <TableCell>24</TableCell>
                    <TableCell>Manchester City</TableCell>  
                    </TableRow>
                    <TableRow>
                    <TableCell>Otamendi</TableCell>
                    <TableCell>35</TableCell>
                    <TableCell>Benfica</TableCell>
                    </TableRow>  
                
                    
                </TableHead>
            </Table>
        </TableContainer>
    </div>
  )
}

export default Data