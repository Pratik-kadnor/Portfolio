import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, User, MessageSquare, Send } from 'lucide-react';
import { submitContactForm } from '../services/api';
import { toast } from '../hooks/use-toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitContactForm(formData);
      toast({
        title: "Success!",
        description: response.message || "Your message has been sent successfully.",
        duration: 5000,
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <Card className="contact-form-card">
        <h3 className="contact-form-title">Send Me a Message</h3>
        <p className="contact-form-subtitle">Have a question or want to work together? Drop me a message!</p>
        
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label className="form-label">
              <User className="form-icon" />
              Name
            </label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <Mail className="form-icon" />
              Email
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <MessageSquare className="form-icon" />
              Message
            </label>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              required
              rows={5}
              className="form-textarea"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="form-submit-btn"
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Sending...
              </>
            ) : (
              <>
                <Send className="btn-icon" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </Card>
    </motion.div>
  );
};

export default ContactForm;
