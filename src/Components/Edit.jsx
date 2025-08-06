import React, { useEffect } from 'react'
import { TiEdit } from "react-icons/ti";
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { getAResumeAPI, updateResumeAPI } from '../service/allApi';
import { TiDeleteOutline } from "react-icons/ti";
import { toast } from "react-toastify";




function Edit({ EditID, setResumeData }) {
    console.log(EditID);

    const [editResumeData, setEditResumeData] = useState({
        name: "",
        jobTitle: "",
        location: "",
        email: "",
        phoneNumber: "",
        github: "",
        linkedIn: "",
        portfolio: "",
        courseName: "",
        college: "",
        university: "",
        year: "",
        jobRole: "",
        company: "",
        companyLocation: "",
        duration: "",
        skills: [],
        summary: "",
        id: ""
    })
    const [editInputSkill, setEditInputSkill] = useState("")

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);

    const handleShow = () => {
        setShow(true);
        getEditResume()
    }

    const getEditResume = async () => {
        try {
            const result = await getAResumeAPI(EditID)
            console.log(result);
            setEditResumeData(result.data)
        } catch (err) {
            console.log(err);
        }
    }

    console.log(editResumeData);

    const handleDeleteSkill = (deleteSkill) => {
        // console.log(`Delete Skill function`, deleteSkill);
        setEditResumeData({ ...editResumeData, skills: editResumeData.skills.filter((item) => item !== deleteSkill) })
    }

    const addSkill = (addSkill) => {
        console.log("Added skill from add function", addSkill);
        if (!addSkill) {
            toast.warning(`Fill the SKill`)
        } else {
            if (editResumeData.skills.includes(addSkill)) {
                toast.warning(`Skill already added..`)
            } else {
                setEditResumeData({ ...editResumeData, skills: [...editResumeData.skills, addSkill] })
            }
            setEditInputSkill("")
        }
    }

    const handleUpdate = async ()=>{
        try {
            const result = await updateResumeAPI(EditID, editResumeData)
            console.log(result);
            setResumeData(result.data)
            handleClose()
        } catch (error) {
            console.log(error); 
        }
    }


    return (
        <>

            <button className='btn btn-primary' onClick={handleShow}>
                <TiEdit />
            </button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>RESUME EDIT</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="mt-3">
                        <h5>Personal Information</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Full Name"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.name}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, name: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Job Title"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.jobTitle}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, jobTitle: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Location"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.location}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, location: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>
                    <div className="mt-3">
                        <h5>Contact Details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Email"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.email}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, email: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Phone Number"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.phoneNumber}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, phoneNumber: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="GitHub Profile Link"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.github}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, github: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="LinkedIn Profile Link"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.linkedIn}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, linkedIn: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Portfolio Link"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.portfolio}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, portfolio: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">
                        <h5>Education details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Course Name"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.courseName}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, courseName: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="College Name"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.college}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, college: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="University"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.university}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, university: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Year of Passout"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.year}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, year: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">
                        <h5>Professional Details</h5>
                        <Grid container spacing={2}>
                            <Grid size={12}>
                                <TextField
                                    label="Job or Internship"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.jobRole}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, jobRole: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Company Name"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.company}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, company: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Location"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.companyLocation}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, companyLocation: e.target.value })}
                                />
                            </Grid>
                            <Grid size={12}>
                                <TextField
                                    label="Duration"
                                    maxRows={4}
                                    variant="standard"
                                    fullWidth
                                    value={editResumeData?.duration}
                                    onChange={(e) => setEditResumeData({ ...editResumeData, duration: e.target.value })}
                                />
                            </Grid>
                        </Grid>
                    </div>

                    <div className="mt-3">
                        <h5>Skills & Certifications</h5>
                        <TextField
                            label="Add Skill"
                            multiline
                            variant="standard"
                            fullWidth
                            value={editInputSkill}
                            onChange={(e) => setEditInputSkill(e.target.value)}
                        />
                        <Button
                            onClick={() => addSkill(editInputSkill)} className="mt-3" variant="outlined">ADD +</Button>
                        <div className="mt-3">
                            <h5>Selected Skills :</h5>
                            <div className="">
                                {
                                    editResumeData?.skills.map((item) => (
                                        <span className='btn btn-primary mb-3 me-3'>{item}<Button
                                            onClick={() => handleDeleteSkill(item)}
                                            className=" me-2 ms-3 text-danger border-danger" variant="outlined"><TiDeleteOutline /></Button></span>
                                    ))
                                }
                            </div>
                            <div className="mt-3">
                                <h3>Added Skils :</h3>
                            </div>
                        </div>

                    </div>

                    <div className="mt-3">
                        <h5>Professional Summary</h5>
                        <TextField
                            label="Write a short summary of yourself"
                            multiline
                            variant="standard"
                            fullWidth
                            rows={4}
                            value={editResumeData?.summary}
                            onChange={(e) => setEditResumeData({ ...editResumeData, summary: e.target.value })}
                        />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <button className='btn btn-danger' onClick={handleClose}>
                        Close
                    </button>
                    <button onClick={handleUpdate} className='btn btn-success'>Update</button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Edit