import React, {useContext} from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { GeneralContext } from './GeneralContext.jsx'

const FormDialog = ({uid, mode}) => {
    // const handleBuyButton = () => {
        
    // }

    const { closeBuyWindow } = useContext(GeneralContext);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const formJson = Object.fromEntries(formData.entries());
        await axios.post("http://localhost:3002/newOrder", {
            name: uid,
            qty: Number(formJson.qty),
            price: Number(formJson.price),
            mode: mode
        });
        // console.log(typeof(formJson.qty), typeof(formJson.price), typeof(uid), typeof(mode));
        closeBuyWindow();
    };

    const handleCancelClick = () => {
        closeBuyWindow();
    }

    return (
        <React.Fragment>
            <Dialog open={true} onClose={handleCancelClick}>
                <DialogTitle>Quantity</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Margin Required 145.80
                    </DialogContentText>
                    <form onSubmit={handleSubmit} id="subscription-form">
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="qty"
                            label="Quantity"
                            type="text"
                            fullWidth
                            variant="standard"
                        />
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="price"
                            name="price"
                            label="Price"
                            type="text"
                            fullWidth
                            variant="standard"
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCancelClick}>Cancel</Button>
                    <Button type="submit" form="subscription-form" >
                        {mode === "Buy" ? "Buy" : "Sell"}
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}

export default FormDialog;