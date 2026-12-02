import React, { useState } from 'react';
import Form from 'react-bootstrap/Form';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import emailjs from '@emailjs/browser';
function BasicExample() {
    const [isSending, setIsSending] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState(null);

    const sendEmail = (event) => {
        event.preventDefault();
        if (isSending) return;

        const form = event.currentTarget;
        setIsSending(true);
        setSubmissionStatus(null);

        emailjs.sendForm('service_yp838v9', 'template_f90yrci', form, {
            publicKey: 'user_gliSFWQT1Y7S20Cz3Dug6',
        })
            .then(() => {
                form.reset();
                setSubmissionStatus({
                    type: 'success',
                    message: 'Thank you. Your message has been sent.',
                });
            })
            .catch((error) => {
                console.error('EmailJS form submission failed:', error);
                setSubmissionStatus({
                    type: 'error',
                    message: 'We could not send your message. Please try again.',
                });
            })
            .finally(() => setIsSending(false));
    }
  return (
    <div style={{backgroundColor:'#F8F8F8', marginTop:'3em'}}>
        <h1 className="abt" style={{width: '100%', textAlign:'center', fontSize: '3vw', fontWeight: '100'}}>Contact Us</h1>
      <h1>
        <hr className="hrline" style={{borderTop:'5px solid',  width:'10%', margin: 'auto', color:'#307672'}}></hr>
      </h1>
        <Container style={{marginTop:'6em', marginBottom:'4em'}}>
            <Row>
                <Col sm={6}>
                    <h3>
                        We'd Love To Hear From You!
                    </h3>
                    <h5>
                    Have a question about Zukolwakhe Church, visiting, or getting
                    involved? Send us a message using the form and we will be glad
                    to hear from you.
                    </h5>
                </Col>
                <Col sm={6}>
                <Form style={{marginTop:'3em', margin:'auto',  }} onSubmit={sendEmail}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control
                  type="email"
                  name="user_email"
                  autoComplete="email"
                  aria-label="Your email"
                  placeholder="Your email"
                  required
                />
            </Form.Group>

            <FloatingLabel controlId="floatingTextarea2" label="Comments">
                <Form.Control
                as="textarea"
                name="message"
                aria-label="Comments"
                placeholder=""
                style={{ height: '100px' }}
                required
                />
            </FloatingLabel>
            <div style={{ textAlign: 'center', marginTop: '2em' }}>
                <Button
                  type="submit"
                  disabled={isSending}
                  style={{ backgroundColor: '#307672', borderColor: '#307672' }}
                >
                  {isSending ? 'Sending...' : 'Send'}
                </Button>
            </div>
            {submissionStatus && (
              <p
                role={submissionStatus.type === 'error' ? 'alert' : 'status'}
                style={{
                  marginTop: '1em',
                  textAlign: 'center',
                  color: submissionStatus.type === 'error' ? '#b42318' : '#307672',
                }}
              >
                {submissionStatus.message}
              </p>
            )}
    </Form>
                </Col>
            </Row>
        </Container>
       
    </div>
  );
}

export default BasicExample;