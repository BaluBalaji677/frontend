import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { personalInfo } from '../data/mock';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_ihjwvz8',
      'template_z8rssbc',
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      'wzX1hz0N8nGDFOirq'
    )
    .then(() => {
      toast({
        title: "Message Sent!",
        description: "Email sent successfully 🚀",
      });
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to send email ❌",
      });
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-emerald-400">Touch</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 bg-slate-900 border-slate-800">
              <Mail className="text-emerald-400 mb-2" />
              <p className="text-white">{personalInfo.email}</p>
            </Card>

            <Card className="p-6 bg-slate-900 border-slate-800">
              <Phone className="text-emerald-400 mb-2" />
              <p className="text-white">{personalInfo.phone}</p>
            </Card>

            <div className="flex gap-4">
              <a href={personalInfo.github} target="_blank" rel="noreferrer">
                <Github className="text-white hover:text-emerald-400" />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="text-white hover:text-emerald-400" />
              </a>
            </div>
          </div>

          {/* Form */}
          <Card className="p-8 bg-slate-900 border-slate-800">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <Input
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />

              {/* Email */}
              <Input
                name="email"
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />

              {/* Message */}
              <Textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="bg-slate-800 border border-slate-700 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
              />

              {/* Button */}
              <Button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                <Send size={16} className="mr-2" />
                Send Message
              </Button>

            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;