import React, { useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { TiDeleteOutline } from "react-icons/ti";
import { addResumeAPI } from "../service/allApi";
import { toast } from "react-toastify";



const steps = [
  "Basic Information",
  "Contact Details",
  "Education details",
  "Work Experience",
  "Skills & Certifications",
  "Review & Submit",
];

function StepperComponent({ resumeData, setResumeData, setIsFinished, setEditID }) {
  console.log(resumeData);

  const { skills, name, jobTitle, location, email, phoneNumber, github, linkedIn, portfolio, courseName, college, university, year, jobRole, company, companyLocation, duration, summary } = resumeData // destructure
  console.log(`Skill array`, skills)

  const [inputSkill, setInputSkill] = useState("")
  console.log(`Input skills are : `, inputSkill);

  const suggestion = ["HTML", "CSS", "JAVASCRIPT", "REACT", "MERN", "ANGULAR", "MEAN", "NODEJS"]

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
    setResumeData(
      {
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
        summary: ""
      }
    )
  };

  const addSkill = (addSkill) => {
    console.log("Added skill from add function", addSkill);
    if (!addSkill) {
      toast.warning(`Fill the SKill`)
    } else {
      if (skills.includes(addSkill)) {
        toast.warning(`Skill already added..`)
      } else {
        setResumeData({ ...resumeData, skills: [...skills, addSkill] })
      }
      setInputSkill("")
    }
  }

  const handleDeleteSkill = (deleteSkill) => {
    console.log(`Delete Skill function`, deleteSkill);
    setResumeData({ ...resumeData, skills: skills.filter((item) => item !== deleteSkill) })
  }

  const handleSubmitResume = async () => {

    if (!skills || !name || !jobTitle || !location || !email || !phoneNumber || !github || !linkedIn || !portfolio || !courseName || !college || !university || !year || !jobRole || !company || !companyLocation || !duration || !summary) {
      toast.info(`Fill the form completely`)
    } else {
      try {
        const result = await addResumeAPI(resumeData)
        console.log(result);
        setEditID(result.data.id)

        if (result.status >= 200 && result.status < 300) {
           toast.success(`Resume Added Successfully`)
          setIsFinished(true)
        } else {
           toast.warning(`Error in adding Resume`)
        }
      } catch (error) {
        console.log(`Server Error, ${error}`);
         toast.error(`Server Error, Please Try Again`)
      }

    }
  }


  const renderStepperContent = (steps) => {
    switch (steps) {
      case 0:
        return (
          <>
            <h5>Personal Information</h5>
            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, name: e.target.value })}
                  value={resumeData.name}
                  label="Full Name"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, jobTitle: e.target.value })}
                  value={resumeData.jobTitle}
                  label="Job Title"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                  value={resumeData?.location}
                  label="Location"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 1:
        return (
          <>
            <h5>Contact Details</h5>
            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                  value={resumeData.email}
                  label="Email"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, phoneNumber: e.target.value })}
                  value={resumeData.phoneNumber}
                  label="Phone Number"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, github: e.target.value })}
                  value={resumeData.github}
                  label="GitHub Profile Link"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, linkedIn: e.target.value })}
                  value={resumeData.linkedIn}
                  label="LinkedIn Profile Link"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, portfolio: e.target.value })}
                  value={resumeData.portfolio}
                  label="Portfolio Link"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 2:
        return (
          <>
            <h5>Education details</h5>
            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, courseName: e.target.value })}
                  value={resumeData.courseName}
                  label="Course Name"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, college: e.target.value })}
                  value={resumeData.college}
                  label="College Name"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, university: e.target.value })}
                  value={resumeData.university}
                  label="University"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, year: e.target.value })}
                  value={resumeData.year}
                  label="Year of Passout"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 3:
        return (
          <>
            <h5>Professional Details</h5>
            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, jobRole: e.target.value })}
                  value={resumeData.jobRole}
                  label="Job or Internship"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, company: e.target.value })}
                  value={resumeData.company}
                  label="Company Name"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, companyLocation: e.target.value })}
                  value={resumeData.companyLocation}
                  label="Location"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  onChange={(e) => setResumeData({ ...resumeData, duration: e.target.value })}
                  value={resumeData.duration}
                  label="Duration"
                  maxRows={4}
                  variant="standard"
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        );
      case 4:
        return (
          <>
            <h5>Skills & Certifications</h5>
            <TextField
              onChange={(e) => setInputSkill(e.target.value)}
              value={inputSkill}
              label="Add Skill"
              multiline
              variant="standard"
              fullWidth
            />
            <Button onClick={() => addSkill(inputSkill)} className="mt-3" variant="outlined">ADD +</Button>
            <div className="mt-3">
              <h5>Suggestions :</h5>
              <div className="">

                {
                  suggestion?.map((item) => (
                    <Button onClick={() => addSkill(item)} className="mt-3 me-2" variant="outlined">{item}</Button>
                  ))
                }

              </div>
              <div className="mt-3">
                <h3>Added Skils :</h3>
                {
                  skills?.length > 0 ?
                    skills?.map((item) => (
                      <span className="btn btn-primary mb-3 me-3">{item}<button onClick={() => handleDeleteSkill(item)} className="ms-3 btn btn-primary"><TiDeleteOutline />
                      </button></span>
                    )) : ""
                }
              </div>
            </div>
          </>
        );
      case 5:
        return (
          <>
            <h5>Professional Summary</h5>
            <TextField
              onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
              value={resumeData.summary}
              label="Write a short summary of yourself"
              multiline
              variant="standard"
              fullWidth
              rows={4}
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Box sx={{ width: "100%", marginBottom: "5%" }} >
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box >
              <Box />
              <div className="d-flex justify-content-between">
                <button className="btn btn-danger" onClick={handleReset}>Reset</button>
                <button
                  onClick={handleSubmitResume} className="btn btn-success" >Add Resume</button>
              </div>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            {renderStepperContent(activeStep)}

            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>

              <Box sx={{ flex: "1 1 auto" }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? "Finish" : "Next"}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </>
  );
}

export default StepperComponent;
