import React , { useState, createContext, act } from 'react';
import BuyActionWindow from './BuyActionWindow.jsx';

export const GeneralContext = createContext({
    openBuyWindow: (uid) => {},
    closeBuyWindow: () => {}
});

export const GeneralContextProvider = (props) => {
    const [open, setOpen] = useState(false);
    const [selectedStockUID, setSelectedStockUID] = useState("");
    const [mode, setMode] = useState("");

    const handleClickOpen = (action, uid) => {
        setOpen(true);
        setMode(action);
        setSelectedStockUID(uid);
    };

    const handleClose = () => {
        setOpen(false);
        setMode("");
        setSelectedStockUID("");
    };

    return (
        <GeneralContext.Provider value={{
            openBuyWindow: handleClickOpen,
            closeBuyWindow: handleClose,
        }} >
            {props.children}
            {open && <BuyActionWindow uid={selectedStockUID} mode={mode} />}
        </GeneralContext.Provider>
    );
};

export default GeneralContextProvider;