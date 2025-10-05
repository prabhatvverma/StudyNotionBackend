"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Avatar,
  useTheme,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  TextField,
  IconButton,
  Chip,
  InputAdornment,
} from "@mui/material";
import {
  Palette as PaletteIcon,
  Brush as BrushIcon,
  PhotoLibrary as PhotoLibraryIcon,
  DesignServices as DesignServicesIcon,
  Image as ImageIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  ExpandMore as ExpandMoreIcon,
  Close as CloseIcon,
  LocalOffer as OfferIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Speed as SpeedIcon,
  Star as StarIcon,
  ThumbUp as ThumbUpIcon,
  AutoAwesome as AutoAwesomeIcon,
  ColorLens as ColorLensIcon,
  Create as CreateIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import Link from "next/link";

const GraphicDesignServicesPage: React.FC = () => {
  const theme = useTheme();
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupShown, setPopupShown] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  useEffect(() => {
    if (popupShown) return;

    const timer = setTimeout(() => {
      if (!popupShown) {
        setPopupOpen(true);
        setPopupShown(true);
      }
    }, 10000);

    const handleScroll = () => {
      if (popupShown) return;

      const scrolled = window.scrollY;
      const threshold = window.innerHeight * 0.5;

      if (scrolled > threshold) {
        setPopupOpen(true);
        setPopupShown(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [popupShown]);

  const handleClosePopup = () => {
    setPopupOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      fullName: formData.name,
      email: formData.email,
      phone: formData.phone,
      productDetails: formData.message,
      offer: "Free Design Consultation",
      subject: "Free Design Consultation Request",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setFeedbackOpen(true);
      setPopupOpen(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setFeedbackOpen(true);
    }
  };

  const benefits = [
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />,
      title: "Creative Excellence",
      description:
        "Stunning designs that capture attention and communicate your brand message effectively.",
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      title: "Fast Delivery",
      description:
        "Quick turnaround times without compromising on quality or creativity.",
    },
    {
      icon: <StarIcon sx={{ fontSize: 40 }} />,
      title: "Professional Quality",
      description:
        "High-resolution, print-ready designs that meet industry standards.",
    },
    {
      icon: <ThumbUpIcon sx={{ fontSize: 40 }} />,
      title: "100% Satisfaction",
      description:
        "We guarantee your satisfaction with unlimited revisions until you're happy.",
    },
    {
      icon: <ColorLensIcon sx={{ fontSize: 40 }} />,
      title: "Brand Consistency",
      description:
        "Maintain consistent brand identity across all your marketing materials.",
    },
    {
      icon: <CreateIcon sx={{ fontSize: 40 }} />,
      title: "Custom Solutions",
      description:
        "Tailored designs that perfectly match your business needs and vision.",
    },
  ];

  const services = [
    {
      icon: <DesignServicesIcon sx={{ fontSize: 30 }} />,
      title: "🎯 Logo Design - Unique logos that reflect your brand identity",
      description:
        "Create memorable logos that represent your brand's personality and values. From concept to final design, we craft unique logos that make your business stand out from the competition.",
    },
    {
      icon: <PhotoLibraryIcon sx={{ fontSize: 30 }} />,
      title:
        "📱 Social Media Graphics - Engaging posts and ads for Instagram, Facebook, LinkedIn, and more",
      description:
        "Eye-catching social media graphics that drive engagement and boost your online presence. Perfect for posts, stories, ads, and all social platforms.",
    },
    {
      icon: <ImageIcon sx={{ fontSize: 30 }} />,
      title:
        "📊 Flyers & Brochures - Attractive designs to promote your products and services",
      description:
        "Professional flyers and brochures that effectively communicate your message and drive action. Perfect for events, promotions, and marketing campaigns.",
    },
    {
      icon: <BrushIcon sx={{ fontSize: 30 }} />,
      title:
        "🖼 Website Banners & Graphics - Clean and professional banners that make your website look great",
      description:
        "Stunning website graphics and banners that enhance your online presence and create a professional impression for your visitors.",
    },
    {
      icon: <PaletteIcon sx={{ fontSize: 30 }} />,
      title:
        "🎨 Custom Illustrations - Creative illustrations tailored to your business story",
      description:
        "Unique illustrations and custom artwork that bring your brand story to life. Perfect for websites, presentations, and marketing materials.",
    },
    {
      icon: <DesignServicesIcon sx={{ fontSize: 30 }} />,
      title: "✨ Creative designs that catch the eye",
      description:
        "Innovative design solutions that grab attention and make your brand memorable. We combine creativity with strategy to deliver designs that work.",
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "Design Brief & Consultation",
      description:
        "We start by understanding your brand, target audience, and design requirements through a detailed consultation to ensure we create exactly what you need.",
    },
    {
      step: "2",
      title: "Concept Development",
      description:
        "Our creative team develops initial concepts and ideas based on your brief, exploring different directions and styles that align with your brand.",
    },
    {
      step: "3",
      title: "Design Creation",
      description:
        "We create professional, high-quality designs using industry-standard tools and techniques, ensuring your graphics look amazing across all platforms.",
    },
    {
      step: "4",
      title: "Review & Feedback",
      description:
        "You review the designs and provide feedback. We make revisions and adjustments to ensure the final result perfectly matches your vision.",
    },
    {
      step: "5",
      title: "Final Delivery",
      description:
        "We deliver your final designs in all required formats (PNG, JPG, PDF, AI, etc.) with full commercial usage rights and print-ready files.",
    },
    {
      step: "6",
      title: "Ongoing Support",
      description:
        "We provide ongoing support and can create additional designs as your business grows and evolves.",
    },
  ];

  const faqs = [
    {
      question: "What file formats do you provide?",
      answer:
        "We provide designs in all standard formats including PNG, JPG, PDF, AI, PSD, and SVG. We also provide print-ready files in high resolution for professional printing.",
    },
    {
      question: "How many revisions are included?",
      answer:
        "We offer unlimited revisions until you're completely satisfied with the design. Our goal is to create exactly what you envision for your brand.",
    },
    {
      question: "What's your typical turnaround time?",
      answer:
        "Most designs are completed within 3-7 business days, depending on complexity. Rush orders can be accommodated with faster delivery times.",
    },
    {
      question: "Do you work with brand guidelines?",
      answer:
        "Yes! We can work with your existing brand guidelines, colors, fonts, and style to maintain consistency across all your marketing materials.",
    },
    {
      question: "Can you help with print design?",
      answer:
        "Absolutely! We specialize in both digital and print design, ensuring your materials look perfect whether viewed online or printed professionally.",
    },
    {
      question: "What if I need changes after delivery?",
      answer:
        "We provide ongoing support and can make adjustments to your designs. We also offer maintenance packages for regular design updates.",
    },
  ];

  const whyDesignMatters = [
    "First Impressions Count: Professional design creates immediate trust and credibility",
    "Brand Recognition: Consistent design helps customers recognize and remember your brand",
    "Competitive Advantage: Stand out from competitors with superior visual design",
    "Increased Engagement: Well-designed graphics get more likes, shares, and engagement",
    "Professional Image: High-quality design reflects the quality of your business",
    "Better Conversions: Good design leads to higher conversion rates and sales",
  ];

  return (
    <Box>
      {/* Exclusive Offer Popup */}
      <Dialog
        open={popupOpen}
        onClose={handleClosePopup}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: "hidden",
            background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
          },
        }}
      >
        <DialogContent sx={{ p: 0, position: "relative" }}>
          <IconButton
            onClick={handleClosePopup}
            sx={{
              position: "absolute",
              right: 16,
              top: 16,
              color: "white",
              bgcolor: "rgba(255, 255, 255, 0.2)",
              "&:hover": {
                bgcolor: "rgba(255, 255, 255, 0.3)",
              },
              zIndex: 1,
            }}
          >
            <CloseIcon />
          </IconButton>

          <Grid container>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 4,
                  color: "white",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Box sx={{ textAlign: "center", mb: 4 }}>
                  <OfferIcon sx={{ fontSize: 60, mb: 2, color: "#ffd700" }} />
                  <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                    🎉 EXCLUSIVE OFFER!
                  </Typography>
                  <Chip
                    label="LIMITED TIME ONLY"
                    sx={{
                      bgcolor: "#ffd700",
                      color: "#1e293b",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      mb: 3,
                    }}
                  />
                </Box>

                <Box sx={{ mb: 4 }}>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 600, mb: 3, textAlign: "center" }}
                  >
                    Get Your FREE Design Consultation!
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    {[
                      "✅ FREE Brand Analysis (Worth $199)",
                      "✅ Logo Design Concepts",
                      "✅ Social Media Graphics Sample",
                      "✅ Custom Design Strategy",
                      "✅ 24/7 Priority Support",
                    ].map((benefit, index) => (
                      <Typography
                        key={index}
                        variant="body1"
                        sx={{ mb: 1, fontSize: "1.1rem" }}
                      >
                        {benefit}
                      </Typography>
                    ))}
                  </Box>

                  <Box
                    sx={{
                      textAlign: "center",
                      p: 3,
                      bgcolor: "rgba(255, 255, 255, 0.2)",
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: 700, color: "#ffd700", mb: 2 }}
                    >
                      🎯 SPECIAL LAUNCH OFFER
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Contact us now to get exclusive pricing and
                      <br />
                      start creating amazing designs today!
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 4,
                  bgcolor: "white",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    color: "text.primary",
                    textAlign: "center",
                  }}
                >
                  Claim Your Offer Now!
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ mb: 3, color: "text.secondary", textAlign: "center" }}
                >
                  Fill out this form and we'll contact you within 24 hours with
                  your exclusive discount!
                </Typography>

                <Box component="form" onSubmit={handleSubmit} sx={{ flex: 1 }}>
                  <TextField
                    name="name"
                    label="Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="primary" />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    name="email"
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="primary" />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    name="phone"
                    label="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon color="primary" />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    name="message"
                    label="Tell us about your design needs *"
                    value={formData.message}
                    onChange={handleInputChange}
                    fullWidth
                    multiline
                    rows={4}
                    required
                    sx={{ mb: 3 }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                      bgcolor: "primary.main",
                      py: 2,
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      background:
                        "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #96e6e1 0%, #fce4ec 100%)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    🚀 GET FREE DESIGN CONSULTATION!
                  </Button>

                  <Typography
                    variant="caption"
                    sx={{
                      mt: 2,
                      display: "block",
                      textAlign: "center",
                      color: "text.secondary",
                    }}
                  >
                    ⏰ Free consultation available for limited time • No spam,
                    we promise
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>

      {/* Success Popup */}
      <Dialog open={feedbackOpen} onClose={() => setFeedbackOpen(false)}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
            color: "white",
          }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>
            Thank you for contacting us!
          </DialogTitle>
          <DialogContent>
            <Typography>
              We have received your request for the Free Design Consultation. We
              will get back to you within 24 hours.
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

      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
          color: "white",
          py: { xs: 8, md: 12 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 700,
                    mb: 3,
                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                    lineHeight: 1.2,
                  }}
                >
                  Make Your Brand Look Amazing with{" "}
                  <Box component="span" sx={{ color: "#ffd700" }}>
                    Creative Graphic Design
                  </Box>
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 4,
                    opacity: 0.9,
                    fontWeight: 300,
                    fontSize: { xs: "1.25rem", md: "1.5rem" },
                  }}
                >
                  Transform your brand with stunning, professional designs that
                  capture attention and drive results. From logos to social
                  media graphics, we create visual content that makes your
                  business stand out and succeed.
                </Typography>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Button
                    variant="contained"
                    size="large"
                    component={Link}
                    href="/contact"
                    sx={{
                      bgcolor: "#ffd700",
                      color: "#1e293b",
                      fontWeight: 600,
                      py: 1.5,
                      px: 4,
                      "&:hover": {
                        bgcolor: "#ffc107",
                        transform: "translateY(-2px)",
                      },
                    }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    Get Free Design Consultation
                  </Button>
                </Box>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: { xs: 300, md: 400 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PaletteIcon sx={{ fontSize: 200, opacity: 0.7 }} />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Why Design Matters Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              Why Professional Design Matters?
            </Typography>
            <Typography
              variant="h6"
              align="center"
              sx={{
                mb: 6,
                color: "text.secondary",
                maxWidth: 1200,
                mx: "auto",
                fontWeight: 400,
              }}
            >
              In today's visual world, professional design is essential for
              business success. Great design builds trust, creates memorable
              brand experiences, and drives customer engagement. It's the
              difference between being noticed and being ignored in a crowded
              marketplace.
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {whyDesignMatters.map((reason, index) => (
              <Grid item xs={12} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <CheckCircleIcon
                      sx={{ color: "primary.main", fontSize: 24, mt: 0.5 }}
                    />
                    <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
                      {reason}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              Why Choose Our Graphic Design Services?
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
              Unlock the power of professional design with our comprehensive
              graphic design solutions
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {benefits.map((benefit, index) => (
              <Grid item xs={12} md={6} lg={4} key={benefit.title}>
                <motion.div
                  style={{ height: "100%" }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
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
                        bgcolor: "primary.main",
                        color: "white",
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                      }}
                    >
                      {benefit.icon}
                    </Avatar>
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                    >
                      {benefit.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {benefit.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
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
              variant="h2"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              Our Graphic Design Services
            </Typography>
            <Typography
              variant="h6"
              align="center"
              sx={{
                mb: 6,
                color: "text.secondary",
                maxWidth: 1200,
                mx: "auto",
                fontWeight: 400,
              }}
            >
              At 247 DigiGrow, we provide comprehensive graphic design services
              designed to enhance your brand's visual identity and drive
              business growth. From logo design and social media graphics to
              print materials and custom illustrations, our creative solutions
              help you stand out and succeed.
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} md={6} key={service.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      p: 4,
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: theme.shadows[8],
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Box
                      sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: "primary.main",
                          color: "white",
                          width: 60,
                          height: 60,
                        }}
                      >
                        {service.icon}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                        >
                          {service.title}
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {service.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Process Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              Our Design Process
            </Typography>
            <Typography
              variant="h6"
              align="center"
              sx={{
                mb: 8,
                color: "text.secondary",
                maxWidth: 600,
                mx: "auto",
                fontWeight: 400,
              }}
            >
              A systematic approach to creating stunning designs that bring your
              vision to life
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {processSteps.map((step, index) => (
              <Grid item xs={12} md={6} lg={4} key={step.step}>
                <motion.div
                  style={{ height: "100%" }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      p: 3,
                      position: "relative",
                      overflow: "visible",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: theme.shadows[8],
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: -15,
                        left: 20,
                        width: 40,
                        height: 40,
                        bgcolor: "primary.main",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: 700,
                        fontSize: "1.2rem",
                      }}
                    >
                      {step.step}
                    </Box>
                    <Box sx={{ pt: 2 }}>
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                      >
                        {step.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {step.description}
                      </Typography>
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              align="center"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2rem", md: "2.5rem" },
              }}
            >
              Frequently Asked Questions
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
              Get answers to common questions about our graphic design services
            </Typography>
          </motion.div>

          <Box>
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Accordion
                  sx={{
                    mb: 2,
                    "&:before": { display: "none" },
                    boxShadow: theme.shadows[2],
                    "&:hover": {
                      boxShadow: theme.shadows[4],
                    },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    sx={{ py: 2 }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 0 }}>
                    <Typography variant="body1" color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
          color: "white",
          py: { xs: 8, md: 10 },
        }}
      >
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  fontSize: { xs: "2rem", md: "2.5rem" },
                }}
              >
                Ready to Transform Your Brand?
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  fontWeight: 300,
                  maxWidth: 700,
                  mx: "auto",
                }}
              >
                Join thousands of successful businesses who trust our design
                services to create stunning visuals that drive results. Get
                started today!
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  href="/contact"
                  sx={{
                    bgcolor: "white",
                    color: "primary.main",
                    fontWeight: 600,
                    py: 2,
                    px: 5,
                    fontSize: "1.1rem",
                    "&:hover": {
                      bgcolor: "grey.100",
                      transform: "translateY(-2px)",
                    },
                  }}
                  endIcon={<ArrowForwardIcon />}
                >
                  Get Free Design Consultation
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: "white",
                    color: "white",
                    fontWeight: 600,
                    py: 2,
                    px: 5,
                    fontSize: "1.1rem",
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.1)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  View Our Portfolio
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default GraphicDesignServicesPage;
