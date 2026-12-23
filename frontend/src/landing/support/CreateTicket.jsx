import React from 'react'

function CreateTicket() {
    return (
        <div className="container py-12">
            <div className="accordion accordion-flush">
                <details className="accordion-item bg-white border-0 my-9" name="accordionExample" >
                    <summary className="accordion-header bg-white fg-black fs-lg fw-medium border border-subtle border-opacity-30">
                        <svg width="1.5rem" className='fg-primary' height="1.5rem" viewBox="0 0 24 24" fill="currentColor" data-d-component="icon" style={{fontSize: "1.5rem"}}><path d="M13 9a1 1 0 1 0-2 0v2H9a1 1 0 1 0 0 2h2v2a1 1 0 1 0 2 0v-2h2a1 1 0 1 0 0-2h-2V9Z"></path><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2ZM4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z" clipRule="evenodd"></path></svg> &nbsp; &nbsp;
                        Account Opening
                        <svg className="accordion-icon fg-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6" /></svg>
                    </summary>
                    <div className="accordion-body fg-primary border border-subtle border-opacity-30">
                        <ul>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Resident individual</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Minor</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Non Resident India (NRI)</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Company, Partnership, HUF and LLP</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Glossary</li></a>
                        </ul>
                    </div>
                </details>
                <details className="accordion-item bg-white border-0 my-9" name="accordionExample" >
                    <summary className="accordion-header bg-white fg-black fs-lg fw-medium border border-subtle border-opacity-30">
                        <i className="fa-regular fa-circle-user fg-primary"></i> &nbsp; &nbsp;
                        Your Zerodha Account
                        <svg className="accordion-icon fg-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6" /></svg>
                    </summary>
                    <div className="accordion-body fg-primary border border-subtle border-opacity-30">
                        <ul>
                            <a href='#' className="text-decoration-none d-block my-6"><li>Your Profile</li></a>
                            <a href='#' className="text-decoration-none d-block my-6"><li>Account Modificaion</li></a>
                            <a href='#' className="text-decoration-none d-block my-6"><li>Client Master Report (CMR) and Depository Participant (DP)</li></a>
                            <a href='#' className="text-decoration-none d-block my-6"><li>Nomination</li></a>
                            <a href='#' className="text-decoration-none d-block my-6"><li>Transfer and conversion of securities</li></a>
                        </ul>
                    </div>
                </details>
                <details className="accordion-item bg-white border-0 my-9" name="accordionExample" >
                    <summary className="accordion-header bg-white fg-black fs-lg fw-medium border border-subtle border-opacity-30">
                        <svg width="1.5rem" height="1.5rem" className='fg-primary' viewBox="0 0 32 32" fill="none" stroke="#387ED1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-label="Funds">
                            <circle cx="16" cy="16" r="13.5" />
                            <path d="M11.5 10H20.5" />
                            <path d="M11.5 13.5H20.5" />
                            <path d="M12.5 10H14.5A3.7 3.7 0 0 1 14.5 17.4H12.5L19 23" />
                        </svg> &nbsp; &nbsp;
                        Funds
                        <svg className="accordion-icon fg-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6" /></svg>
                    </summary>
                    <div className="accordion-body fg-primary border border-subtle border-opacity-30">
                        <ul>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Add money</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Withdraw money</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>Add bank accounts</li></a>
                            <a href="#" className="text-decoration-none d-block my-6"><li>eMandates</li></a>
                        </ul>
                    </div>
                </details>
            </div>
        </div>
    );
}

export default CreateTicket;