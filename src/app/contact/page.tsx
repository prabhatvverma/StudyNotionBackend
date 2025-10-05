"use client";
import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
  Send as SendIcon,
  Business as BusinessIcon,
  Support as SupportIcon,
  Campaign as CampaignIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useForm, Controller } from "react-hook-form";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ContactPage: React.FC = () => {
  const theme = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null
  );
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
          offer: "General Contact",
          subject: "Website Contact Form",
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      setSubmitStatus("success");
      setFeedbackOpen(true);
      reset();
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <EmailIcon sx={{ fontSize: 30 }} />,
      title: "✉ Email Us",
      value: "247digigrow@gmail.com",
      description: "Send us an email anytime for free consultation",
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 30 }} />,
      title: "📞 Call Us",
      value: "+917007728097",
      description: "Call us for instant support and consultation",
    },
    {
      icon: <LocationIcon sx={{ fontSize: 30 }} />,
      title: "🎨 Services",
      value: "Graphic Design & Digital Marketing",
      description: "Creative designs that make your brand stand out",
    },
    {
      icon: <TimeIcon sx={{ fontSize: 30 }} />,
      title: "✅ Guarantee",
      value: "100% Satisfaction Guaranteed",
      description: "Fast delivery, affordable rates, great quality",
    },
  ];

  const services = [
    {
      icon: <CampaignIcon sx={{ fontSize: 40 }} />,
      title: "🎯 Design Consultation",
      description:
        "Get expert advice on your graphic design needs and brand identity",
    },
    {
      icon: <SupportIcon sx={{ fontSize: 40 }} />,
      title: "⚡ Fast Delivery",
      description: "Quick turnaround on all design projects with no delays",
    },
    {
      icon: <BusinessIcon sx={{ fontSize: 40 }} />,
      title: "✨ Creative Solutions",
      description: "Eye-catching designs that make your brand look amazing",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          py: { xs: 8, md: 12 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h1"
              sx={{
                fontWeight: 700,
                mb: 3,
                fontSize: { xs: "2.5rem", md: "3.5rem" },
              }}
            >
              Get In{" "}
              <Box component="span" sx={{ color: "#fbbf24" }}>
                Touch
              </Box>
            </Typography>
            <Typography
              variant="h5"
              sx={{
                opacity: 0.9,
                fontWeight: 300,
                maxWidth: 800,
                mx: "auto",
                fontSize: { xs: "1.25rem", md: "1.5rem" },
              }}
            >
              Ready to boost your brand's image with amazing graphic designs?
              Let's discuss how CreativeBoost Digital can help make your brand
              stand out.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Contact Form and Info Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={6}>
            {/* Contact Form */}
            <Grid item xs={12} lg={7}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card elevation={8} sx={{ p: 4 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                      color: "text.primary",
                      fontSize: { xs: "1.75rem", md: "2.25rem" },
                    }}
                  >
                    Send us a Message
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ mb: 4, color: "text.secondary" }}
                  >
                    Fill out the form below and we'll get back to you within 24
                    hours.
                  </Typography>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <Controller
                          name="name"
                          control={control}
                          rules={{
                            required: "Name is required",
                            minLength: {
                              value: 2,
                              message: "Name must be at least 2 characters",
                            },
                          }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Full Name *"
                              error={!!errors.name}
                              helperText={errors.name?.message}
                              sx={{ mb: 2 }}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Controller
                          name="email"
                          control={control}
                          rules={{
                            required: "Email is required",
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: "Invalid email address",
                            },
                          }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Email Address *"
                              type="email"
                              error={!!errors.email}
                              helperText={errors.email?.message}
                              sx={{ mb: 2 }}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Controller
                          name="phone"
                          control={control}
                          rules={{
                            required: "Phone number is required",
                            pattern: {
                              value: /^[\+]?[1-9][\d]{0,15}$/,
                              message: "Invalid phone number",
                            },
                          }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Phone Number *"
                              type="tel"
                              error={!!errors.phone}
                              helperText={errors.phone?.message}
                              sx={{ mb: 2 }}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Controller
                          name="message"
                          control={control}
                          rules={{
                            required: "Message is required",
                            minLength: {
                              value: 10,
                              message: "Message must be at least 10 characters",
                            },
                          }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Message *"
                              multiline
                              rows={4}
                              error={!!errors.message}
                              helperText={errors.message?.message}
                              sx={{ mb: 3 }}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          fullWidth
                          disabled={isSubmitting}
                          sx={{
                            py: 2,
                            fontSize: "1.1rem",
                            fontWeight: 600,
                            "&:hover": {
                              transform: "translateY(-2px)",
                            },
                          }}
                          endIcon={
                            isSubmitting ? (
                              <CircularProgress size={20} color="inherit" />
                            ) : (
                              <SendIcon />
                            )
                          }
                        >
                          {isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                      </Grid>
                    </Grid>
                  </form>
                </Card>
              </motion.div>
            </Grid>

            {/* Contact Information */}
            <Grid item xs={12} lg={5}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card elevation={8} sx={{ p: 4, height: "100%" }}>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 600, mb: 3, color: "text.primary" }}
                  >
                    Contact Information
                  </Typography>
                  <List>
                    {contactInfo.map((item) => (
                      <ListItem
                        key={item.title}
                        sx={{ alignItems: "flex-start" }}
                      >
                        <ListItemIcon>
                          <Avatar
                            sx={{ bgcolor: "primary.main", color: "white" }}
                          >
                            {item.icon}
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                              {item.title}
                            </Typography>
                          }
                          secondary={
                            <>
                              <Typography
                                variant="body1"
                                sx={{ color: "text.primary" }}
                              >
                                {item.value}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ color: "text.secondary" }}
                              >
                                {item.description}
                              </Typography>
                            </>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Card>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Services Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h3"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "1.75rem", md: "2.25rem" },
              }}
            >
              How Can We Help?
            </Typography>
            <Typography
              variant="h6"
              align="center"
              sx={{
                mb: 6,
                color: "text.secondary",
                maxWidth: 600,
                mx: "auto",
                fontWeight: 400,
              }}
            >
              Whether you need consultation, support, or partnership
              opportunities, we're here to help your business succeed.
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} md={4} key={service.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      p: 3,
                      textAlign: "center",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: theme.shadows[10],
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: "secondary.main",
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                      }}
                    >
                      {service.icon}
                    </Avatar>
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ lineHeight: 1.7 }}
                    >
                      {service.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Map Section Placeholder */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h3"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 4,
                color: "text.primary",
                fontSize: { xs: "1.75rem", md: "2.25rem" },
              }}
            >
              Find Us
            </Typography>
            <Box
              sx={{
                height: { xs: 300, md: 400 },
                bgcolor: "grey.100",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px dashed",
                borderColor: "grey.300",
              }}
            >
              <Typography variant="h6" color="text.secondary">
                Interactive Map Placeholder
                <br />
                (Google Maps Integration)
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Success Popup */}
      <Dialog open={feedbackOpen} onClose={() => setFeedbackOpen(false)}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>
            Thank you for contacting us!
          </DialogTitle>
          <DialogContent>
            <Typography>
              We have received your message. We will get back to you within 24
              hours.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setFeedbackOpen(false)}
              variant="contained"
              sx={{
                bgcolor: "white",
                color: "primary.main",
                fontWeight: 700,
                "&:hover": { bgcolor: "grey.100" },
              }}
            >
              Close
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
};

export default ContactPage;
