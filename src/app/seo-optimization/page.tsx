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
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  Analytics as AnalyticsIcon,
  Speed as SpeedIcon,
  Visibility as VisibilityIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  ExpandMore as ExpandMoreIcon,
  Assessment as AssessmentIcon,
  Link as LinkIcon,
  Close as CloseIcon,
  LocalOffer as OfferIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Public as PublicIcon,
  SearchOff as SearchOffIcon,
  BarChart as BarChartIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import Link from "next/link";

const SEOOptimizationPage: React.FC = () => {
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
      offer: "Free SEO Audit",
      subject: "Free SEO Audit Request",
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
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      title: "Higher Rankings",
      description:
        "Achieve top positions in search results with our proven SEO strategies.",
    },
    {
      icon: <VisibilityIcon sx={{ fontSize: 40 }} />,
      title: "Increased Visibility",
      description:
        "Get discovered by more potential customers searching for your services.",
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      title: "Faster Loading",
      description:
        "Optimize your website speed for better user experience and rankings.",
    },
    {
      icon: <AnalyticsIcon sx={{ fontSize: 40 }} />,
      title: "Data-Driven Results",
      description: "Track performance with detailed analytics and reporting.",
    },
    {
      icon: <PublicIcon sx={{ fontSize: 40 }} />,
      title: "Local SEO",
      description:
        "Dominate local search results and attract nearby customers.",
    },
    {
      icon: <BarChartIcon sx={{ fontSize: 40 }} />,
      title: "ROI Focused",
      description:
        "Get measurable returns on your SEO investment with clear metrics.",
    },
  ];

  const services = [
    {
      icon: <SearchIcon sx={{ fontSize: 30 }} />,
      title: "Keyword Research & Analysis",
      description:
        "Discover high-value keywords that your target audience is searching for, with comprehensive analysis of search volume, competition, and ranking potential.",
    },
    {
      icon: <AssessmentIcon sx={{ fontSize: 30 }} />,
      title: "On-Page SEO Optimization",
      description:
        "Optimize your website's content, meta tags, headings, and structure to improve search engine visibility and user experience.",
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 30 }} />,
      title: "Technical SEO Audits",
      description:
        "Comprehensive technical analysis including site speed, mobile optimization, crawlability, and Core Web Vitals performance.",
    },
    {
      icon: <LinkIcon sx={{ fontSize: 30 }} />,
      title: "Link Building Strategy",
      description:
        "Build high-quality backlinks from authoritative websites to boost your domain authority and search rankings.",
    },
    {
      icon: <PublicIcon sx={{ fontSize: 30 }} />,
      title: "Local SEO Services",
      description:
        "Optimize your business for local search results, Google My Business, and location-based queries to attract nearby customers.",
    },
    {
      icon: <AnalyticsIcon sx={{ fontSize: 30 }} />,
      title: "SEO Performance Reporting",
      description:
        "Detailed monthly reports with rankings, traffic analysis, and actionable insights to track your SEO progress.",
    },
  ];

  const processSteps = [
    {
      step: "1",
      title: "SEO Audit & Analysis",
      description:
        "We conduct a comprehensive analysis of your current website, identifying opportunities and issues that are affecting your search rankings.",
    },
    {
      step: "2",
      title: "Keyword Strategy Development",
      description:
        "Research and select the most valuable keywords for your business, creating a strategic plan to target high-converting search terms.",
    },
    {
      step: "3",
      title: "On-Page Optimization",
      description:
        "Optimize your website's content, structure, and technical elements to improve search engine visibility and user experience.",
    },
    {
      step: "4",
      title: "Technical SEO Implementation",
      description:
        "Address technical issues like site speed, mobile optimization, and crawlability to ensure search engines can properly index your site.",
    },
    {
      step: "5",
      title: "Link Building & Authority",
      description:
        "Build high-quality backlinks and improve your domain authority through strategic link acquisition and content marketing.",
    },
    {
      step: "6",
      title: "Monitoring & Optimization",
      description:
        "Continuously monitor performance, track rankings, and optimize strategies based on data and search engine algorithm updates.",
    },
  ];

  const faqs = [
    {
      question: "How long does it take to see SEO results?",
      answer:
        "SEO is a long-term strategy. You can typically see initial improvements in 3-6 months, with significant results in 6-12 months. However, some technical improvements may show faster results.",
    },
    {
      question: "What's included in your SEO services?",
      answer:
        "Our SEO services include keyword research, on-page optimization, technical SEO audits, link building, local SEO, content optimization, and monthly performance reporting with detailed analytics.",
    },
    {
      question: "Do you guarantee first page rankings?",
      answer:
        "While we can't guarantee specific rankings due to the competitive nature of SEO, we use proven strategies and best practices to significantly improve your search visibility and rankings.",
    },
    {
      question: "How do you measure SEO success?",
      answer:
        "We track key metrics including keyword rankings, organic traffic growth, conversion rates, click-through rates, and overall website performance using Google Analytics and Search Console.",
    },
    {
      question: "What's the difference between SEO and paid advertising?",
      answer:
        "SEO focuses on organic (free) search results through optimization, while paid advertising involves paying for immediate visibility. SEO provides long-term sustainable results, while paid ads offer immediate but temporary visibility.",
    },
    {
      question: "Do you work with local businesses?",
      answer:
        "Yes! We specialize in local SEO services to help local businesses dominate search results in their area, including Google My Business optimization and local citation building.",
    },
  ];

  const whySEOMatters = [
    "Higher Visibility: 75% of users never scroll past the first page of search results",
    "Cost Effective: SEO provides long-term value compared to paid advertising",
    "Builds Trust: Higher rankings signal authority and credibility to users",
    "Targeted Traffic: Attract visitors who are actively searching for your services",
    "Competitive Advantage: Outrank competitors and capture their market share",
    "Measurable Results: Track progress with detailed analytics and reporting",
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
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
                    Get Your FREE SEO Audit!
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    {[
                      "✅ FREE Website SEO Analysis (Worth $299)",
                      "✅ Keyword Research Report",
                      "✅ Technical SEO Audit",
                      "✅ Competitor Analysis",
                      "✅ Custom SEO Strategy",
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
                      start boosting your search rankings today!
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
                    label="Tell us about your website and SEO goals *"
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
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    🚀 GET FREE SEO AUDIT!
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
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <DialogTitle sx={{ fontWeight: 700 }}>
            Thank you for contacting us!
          </DialogTitle>
          <DialogContent>
            <Typography>
              We have received your request for the Free SEO Audit. We will get
              back to you within 24 hours.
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
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
                  Boost Your Search Rankings with{" "}
                  <Box component="span" sx={{ color: "#ffd700" }}>
                    Professional SEO Services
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
                  Dominate search results and drive more organic traffic to your
                  website. Our comprehensive SEO strategies help you rank
                  higher, attract qualified leads, and grow your business with
                  sustainable, long-term results.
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
                    Get Free SEO Audit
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
                  <SearchIcon sx={{ fontSize: 200, opacity: 0.7 }} />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Why SEO Matters Section */}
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
              Why SEO Matters for Your Business?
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
              Search Engine Optimization is crucial for online success. With 93%
              of online experiences beginning with a search engine, appearing on
              the first page of search results is essential for business growth.
              SEO helps you attract qualified traffic, build authority, and
              generate sustainable organic growth that compounds over time.
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {whySEOMatters.map((reason, index) => (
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
              Why Choose Our SEO Services?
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
              Unlock the power of search engine optimization with our
              comprehensive SEO solutions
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
              Our SEO Services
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
              At 247 DigiGrow, we provide comprehensive SEO services designed to
              improve your search rankings, drive organic traffic, and grow your
              business. From keyword research and on-page optimization to
              technical SEO and link building, our strategies focus on
              delivering measurable results that boost your online visibility
              and revenue.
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
              Our SEO Process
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
              A systematic approach to improving your search rankings and
              driving organic traffic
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
              Get answers to common questions about our SEO services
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
                Ready to Dominate Search Results?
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
                Join thousands of successful businesses who trust our SEO
                services to drive organic traffic and grow their revenue. Get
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
                  Get Free SEO Audit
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

export default SEOOptimizationPage;
