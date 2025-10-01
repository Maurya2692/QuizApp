import React from "react";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  CardActions,
  Box,
  TextField,
} from "@mui/material";

class Quiz1 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      userName: "",
      quizStarted: false,
      questionIndex: 0,
      questions: [
        {
          Question: "What is the capital of France?",
          Options: ["Berlin", "Madrid", "Paris", "Rome"],
          Answer: "Paris",
        },
        {
          Question: "What is the chemical symbol for Gold?",
          Options: ["Ag", "Au", "Gd", "Go"],
          Answer: "Au",
        },
        {
          Question: "In which year did the Titanic sink?",
          Options: ["1905", "1912", "1918", "1920"],
          Answer: "1912",
        },
        {
          Question: "Which language is used to create web pages?",
          Options: ["Python", "HTML", "C++", "Java"],
          Answer: "HTML",
        },
        {
          Question: "What is the hardest natural substance on Earth?",
          Options: ["Gold", "Iron", "Diamond", "Quartz"],
          Answer: "Diamond",
        },
      ],
      SelectedOptions: {},
      Score: 0,
      showScore: false,
    };
  }

  handleNameChange = (e) => {
    this.setState({ userName: e.target.value });
  };

  startQuiz = () => {
    if (this.state.userName.trim() !== "") {
      this.setState({ quizStarted: true });
    } else {
      alert("Please enter your name to start the quiz.");
    }
  };

  handleChange = (e, index) => {
    let x = this.state.SelectedOptions;
    x[index] = e.target.value;
    this.setState({ SelectedOptions: x });
  };

  handleSubmit = () => {
    let score = 0;
    this.state.questions.forEach((q, index) => {
      if (this.state.SelectedOptions[index] === q.Answer) {
        score += 1;
      }
    });
    this.setState({ Score: score, showScore: true });
  };

  handleNext = () => {
    if (this.state.questionIndex < this.state.questions.length - 1) {
      this.setState({ questionIndex: this.state.questionIndex + 1 });
    }
  };

  handlePrevious = () => {
    if (this.state.questionIndex > 0) {
      this.setState({ questionIndex: this.state.questionIndex - 1 });
    }
  };

  downloadCertificate = () => {
  const { userName, Score, questions } = this.state;

  document.getElementById("certName").innerText = userName;

  const certDiv = document.getElementById("certificate");
  certDiv.style.display = "block"; // Show for rendering

  html2canvas(certDiv).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: [canvas.width, canvas.height],
    });
    pdf.addImage(imgData, "PNG", 0, 0);
    pdf.save(`${userName}_Certificate.pdf`);
    certDiv.style.display = "none"; // Hide again
  });
};
  render() {
    const {
      userName,
      quizStarted,
      questionIndex,
      questions,
      SelectedOptions,
      showScore,
      Score,
    } = this.state;

    if (!quizStarted) {
      return (
        <Box mt={8} display="flex" flexDirection="column" alignItems="center">
          <Typography variant="h4" gutterBottom>Welcome to the Quiz</Typography>
          <TextField
            label="Enter Your Name"
            value={userName}
            onChange={this.handleNameChange}
            variant="outlined"
            sx={{ width: "300px", mb: 2 }}
          />
          <Button variant="contained" color="primary" onClick={this.startQuiz}>
            Start Quiz
          </Button>
        </Box>
      );
    }

    const currentQuestion = questions[questionIndex];

    return (
      <Box display="flex" flexDirection="column" alignItems="center" mt={4}>
        <Typography variant="h4" gutterBottom>
          Hello, {userName}! Let's Start the Quiz
        </Typography>

        <Card sx={{ maxWidth: 600, width: "100%", p: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Question {questionIndex + 1} of {questions.length}
            </Typography>

            <Typography variant="body1" sx={{ mb: 2 }}>
              {currentQuestion.Question}
            </Typography>

            <FormControl component="fieldset">
              <RadioGroup
                name={"Options" + questionIndex}
                value={SelectedOptions[questionIndex] || ""}
                onChange={(e) => this.handleChange(e, questionIndex)}
              >
                {currentQuestion.Options.map((opt, idx) => (
                  <FormControlLabel
                    key={idx}
                    value={opt}
                    control={<Radio />}
                    label={opt}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          </CardContent>

          <CardActions sx={{ justifyContent: "space-between", px: 2 }}>
            <Button
              variant="outlined"
              onClick={this.handlePrevious}
              disabled={questionIndex === 0}
            >
              Previous
            </Button>

            {questionIndex < questions.length - 1 ? (
              <Button variant="contained" onClick={this.handleNext}>
                Next
              </Button>
            ) : (
              <Button
                variant="contained"
                color="success"
                onClick={this.handleSubmit}
              >
                Submit
              </Button>
            )}
          </CardActions>
        </Card>

        {showScore && (
          <Box mt={3} textAlign="center">
            <Typography variant="h6" color="primary">
              {userName}, your Score is: {Score} / {questions.length}
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              sx={{ mt: 2 }}
              onClick={this.downloadCertificate}
            >
              Download Certificate
            </Button>
          </Box>
        )}

        {/* Hidden Certificate */}
        <div
          id="certificate"
          style={{
            width: "800px",
            height: "600px",
            padding: "50px",
            border: "10px solid #1976d2",
            marginTop: "40px",
            display: "none",
            textAlign: "center",
            backgroundColor: "#fff",
            fontFamily: "serif",
          }}
        >
          <h1 style={{ marginTop: "50px", fontSize: "40px", color: "#1976d2" }}>
            Certificate of Completion
          </h1>
          <p style={{ fontSize: "20px", marginTop: "40px" }}>
            This is to certify that
          </p>
          <h2 id="certName" style={{ fontSize: "30px", color: "#444" }}></h2>
          <p style={{ fontSize: "20px", marginTop: "20px" }}>
            has successfully completed the quiz with a score of {Score} out of{" "}
            {questions.length}.
          </p>
          <p style={{ marginTop: "80px", fontSize: "16px", color: "#999" }}>
            Generated by Quiz App - {new Date().toLocaleDateString()}
          </p>
        </div>
      </Box>
    );
  }
}

export default Quiz1;
