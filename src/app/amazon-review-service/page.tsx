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
  RateReview as RateReviewIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  Analytics as AnalyticsIcon,
  People as PeopleIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  ExpandMore as ExpandMoreIcon,
  Verified as VerifiedIcon,
  ShoppingCart as ShoppingCartIcon,
  Timeline as TimelineIcon,
  Support as SupportIcon,
  Assessment as AssessmentIcon,
  Campaign as CampaignIcon,
  Close as CloseIcon,
  LocalOffer as OfferIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import Link from "next/link";

const AmazonReviewServicePage: React.FC = () => {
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
    if (popupShown) return; // Don't set up listeners if popup has already been shown

    const timer = setTimeout(() => {
      if (!popupShown) {
        setPopupOpen(true);
        setPopupShown(true);
      }
    }, 10000); // 10 seconds

    const handleScroll = () => {
      if (popupShown) return; // Don't show again if already shown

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
    // Don't reset popupShown here - we want it to stay true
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
      offer: "Free Amazon Audit",
      subject: "Free Amazon Audit Request",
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
      icon: <StarIcon sx={{ fontSize: 40 }} />,
      title: "Enhanced Credibility",
      description:
        "Build trust with authentic, verified reviews from real customers.",
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      title: "Improved Rankings",
      description: "Boost your product visibility in Amazon search results.",
    },
    {
      icon: <ShoppingCartIcon sx={{ fontSize: 40 }} />,
      title: "Increased Sales",
      description:
        "Convert more visitors into buyers with positive social proof.",
    },
    {
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      title: "Customer Engagement",
      description: "Foster stronger relationships with your customer base.",
    },
    {
      icon: <TimelineIcon sx={{ fontSize: 40 }} />,
      title: "Time Efficiency",
      description: "Save time with our automated review management system.",
    },
    {
      icon: <SupportIcon sx={{ fontSize: 40 }} />,
      title: "Proactive Management",
      description: "Continuous monitoring and optimization of your reviews.",
    },
  ];

  const services = [
    {
      icon: <VerifiedIcon sx={{ fontSize: 30 }} />,
      title: "Authentic Review Building",
      description:
        "Gain customer trust with authentic, verified reviews that showcase product reliability and boost conversions on Amazon.",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 30 }} />,
      title: "Amazon Trial Program",
      description:
        "Encourage customers to test your products for free, gather genuine experiences, and convert feedback into powerful reviews.",
    },
    {
      icon: <AssessmentIcon sx={{ fontSize: 30 }} />,
      title: "Review Monitoring & Performance Checks",
      description:
        "Stay updated with customer opinions by tracking reviews, spotting trends, and improving product strategies for better results.",
    },
    {
      icon: <CampaignIcon sx={{ fontSize: 30 }} />,
      title: "Amazon Account Management",
      description:
        "Ensure your Amazon account is set up correctly and optimized for maximum visibility and performance.",
    },
    {
      icon: <PeopleIcon sx={{ fontSize: 30 }} />,
      title: "Amazon Customer Engagement",
      description:
        "Foster strong relationships with customers through proactive engagement, addressing concerns, and encouraging reviews.",
    },
    {
      icon: <AnalyticsIcon sx={{ fontSize: 30 }} />,
      title: "Amazon Review Optimization",
      description:
        "Enhance your product's visibility and appeal by optimizing reviews, ensuring they are relevant and impactful.",
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "Consultation & Needs Assessment",
      description:
        "Contact us to discuss your products and review goals. We provide a detailed consultation to understand your requirements and develop a customized review strategy.",
    },
    {
      step: "2",
      title: "Order Confirmation",
      description:
        "Confirm your order with a minimum of 50 reviews to ensure smooth planning and delivery.",
    },
    {
      step: "3",
      title: "Advance Payment",
      description:
        "An initial payment covering the product cost plus 50% of review charges secures your order. This guarantees authentic, high-quality reviews.",
    },
    {
      step: "4",
      title: "Review Scheduling",
      description:
        "We create a review schedule based on your needs. Typically, 30–50 reviews are posted per day, but this can be tailored to your timeline.",
    },
    {
      step: "5",
      title: "Review Process",
      description:
        "Our verified buyers purchase the product and leave genuine, well-written reviews that highlight key features, benefits, and unique selling points.",
    },
    {
      step: "6",
      title: "Continuous Support",
      description:
        "We offer ongoing review support to maintain a consistent stream of positive, verified feedback and enhance your product credibility over time.",
    },
  ];

  const faqs = [
    {
      question: "How do Amazon reviews help my business?",
      answer:
        "Amazon reviews increase trust, boost product rankings, improve conversion rates, and provide valuable social proof that influences purchasing decisions.",
    },
    {
      question: "Are your review services compliant with Amazon's terms?",
      answer:
        "Yes, we follow Amazon's guidelines and best practices to ensure all reviews are authentic and compliant with their terms of service.",
    },
    {
      question: "How long does it take to see results?",
      answer:
        "You can typically see initial reviews within 7-14 days, with significant improvements in rankings and sales within 30-45 days.",
    },
    {
      question: "What makes your reviews authentic?",
      answer:
        "Our reviews come from verified buyers who actually purchase and use your products, ensuring genuine feedback and compliance.",
    },
    {
      question: "Can you help with negative review management?",
      answer:
        "Yes, we provide comprehensive review management including monitoring, response strategies, and reputation repair services.",
    },
    {
      question: "Do you provide ongoing support?",
      answer:
        "Absolutely! We offer continuous monitoring, optimization, and additional review services to maintain your competitive advantage.",
    },
  ];

  const whyReviewsMatter = [
    "Build Confidence: Shoppers depend on reviews to trust a product.",
    "Increase Trust: Potential buyers rely on reviews to make informed decisions.",
    "Improve Rankings: Highly rated items are prioritized in search results.",
    "Maximize Sales: Favorable feedback greatly improves purchase decisions.",
    "Gain Competitive Edge: Stand out from competitors with superior review profiles.",
    "Improve Conversion Rates: Positive reviews significantly increase the likelihood of purchase.",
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
            background: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
          },
        }}
      >
        <DialogContent sx={{ p: 0, position: "relative" }}>
          {/* Close Button */}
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
            {/* Left Side - Offer Details */}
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
                    Get Your FREE Amazon Audit!
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    {[
                      "✅ FREE Amazon Account Audit (Worth $299)",
                      "✅ 10 Guaranteed Verified Reviews",
                      "✅ 24/7 Priority Support",
                      "✅ Custom Review Strategy",
                      "✅ Risk-Free Guarantee",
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
                      start boosting your Amazon sales today!
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Right Side - Contact Form */}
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
                    label="Tell us about your Amazon products *"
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
                        "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #e55a2b 0%, #e08419 100%)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    🚀 GET FREE AMAZON AUDIT!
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
                    ⏰ Free audit available for limited time • No spam, we
                    promise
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
            background: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
            color: "white",
          }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>
            Thank you for contacting us!
          </DialogTitle>
          <DialogContent>
            <Typography>
              We have received your request for the Free Amazon Audit. We will
              get back to you within 24 hours.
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
          background: "linear-gradient(135deg, #0aa849ff 0%, #0d9b4f26 100%)",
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
                  Boost Your Amazon Sales with{" "}
                  <Box component="span" sx={{ color: "#ffd700" }}>
                    Professional Review Services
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
                  Grow your Amazon store with our trusted review services. We
                  deliver genuine, positive reviews that enhance credibility,
                  improve product rankings, and attract more buyers. Strengthen
                  your reputation, boost customer engagement, and turn reviews
                  into consistent sales growth effortlessly.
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
                    Get Free Consultation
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
                  <RateReviewIcon sx={{ fontSize: 200, opacity: 0.7 }} />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Why Amazon Reviews Matter Section */}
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
              Why Amazon Reviews Matter?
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
              Customer feedback is the backbone of success on Amazon. Positive
              reviews act as social proof, convincing new shoppers of your
              product’s authenticity and value. Amazon’s algorithm rewards
              well-reviewed products with better visibility in search results,
              leading to more clicks. With improved exposure and trusted
              recommendations, your chances of turning visitors into paying
              customers increase dramatically.
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {whyReviewsMatter.map((reason, index) => (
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
              Why Choose Our Amazon Review Services?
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
              Unlock the power of authentic reviews with our comprehensive
              Amazon review management solutions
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
              Our Amazon Review Services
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
              At 247 DigiGrow, we provide reliable Amazon Review Services
              designed to build trust, improve visibility, and increase sales.
              From verified reviews and product testing to review monitoring,
              optimization, and customer engagement, our strategies focus on
              boosting your brand credibility while staying fully compliant.
              With us, you get authentic feedback that drives higher rankings,
              stronger conversions, and long-term growth on Amazon.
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
              Our Proven Process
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
              A systematic approach to building your Amazon review profile and
              boosting sales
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
              Get answers to common questions about our Amazon review services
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
                Ready to Boost Your Amazon Sales?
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
                Join thousands of successful Amazon sellers who trust our review
                services to drive sales and build credibility. Get started
                today!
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
                  Get Free Consultation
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
                  Schedule a Meeting
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default AmazonReviewServicePage;
