"use client";
import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Paper,
  useTheme,
  useMediaQuery,
  Chip,
} from "@mui/material";
import {
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  RateReview as RateReviewIcon,
  DesignServices as DesignServicesIcon,
  Analytics as AnalyticsIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  Star as StarIcon,
  Verified as VerifiedIcon,
  Security as SecurityIcon,
  Assessment as AssessmentIcon,
  Speed as SpeedIcon,
  AttachMoney as AttachMoneyIcon,
  Groups as GroupsIcon,
  DeveloperMode as DeveloperModeIcon,
} from "@mui/icons-material";
// import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import heroImage from "./../../public/heroImage.png";
import whyUs from "./../../public/whyChooseUs.png";
const HomePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();

  const services = [
    {
      icon: <RateReviewIcon sx={{ fontSize: 40 }} />,
      title: "Amazon Product Review Service",
      description:
        "Boost your Amazon product rankings with authentic, high-quality reviews that drive sales.",
      link: "/amazon-review-service",
    },
    {
      icon: <SearchIcon sx={{ fontSize: 40 }} />,
      title: "SEO Optimization",
      description:
        "Boost your search rankings and organic traffic with our proven SEO strategies.",
      link: null,
    },
    // {
    //   icon: <PeopleIcon sx={{ fontSize: 40 }} />,
    //   title: "Social Media Marketing",
    //   description:
    //     "Engage your audience and build brand awareness across all social platforms.",
    //   link: null,
    // },

    {
      icon: <DesignServicesIcon sx={{ fontSize: 40 }} />,
      title: "Web Design",
      description:
        "Create stunning, responsive websites that captivate and convert visitors.",
      link: null,
    },
    {
      icon: <DeveloperModeIcon sx={{ fontSize: 40 }} />,
      title: "Web",
      description:
        "Build fast, scalable, and secure web applications tailored to your business needs.",
      link: null,
    },
    {
      icon: <AnalyticsIcon sx={{ fontSize: 40 }} />,
      title: "App Development",
      description:
        "Build fast, scalable, and secure mobile applications tailored to your business needs.",
      link: null,
    },
  ];

  const stats = [
    { number: "500+", label: "Clients Served" },
    { number: "1000+", label: "Projects Completed" },
    { number: "99%", label: "Client Satisfaction" },
    { number: "5+", label: "Years Experience" },
  ];

  const features = [
    "360-degree digital marketing solutions",
    "Data-driven strategies and optimization",
    "Transparent reporting and communication",
    "Expert team with proven track record",
    "Customized approaches for each business",
    "Continuous monitoring and improvement",
  ];

  return (
    <>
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
                  Grow Your Business with{" "}
                  <Box component="span" sx={{ color: "#fbbf24" }}>
                    Digital Marketing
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
                  Empowering businesses with cutting-edge digital marketing
                  solutions. We help you achieve sustainable growth through
                  strategic marketing initiatives.
                </Typography>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Button
                    variant="contained"
                    size="large"
                    component={Link}
                    href="/contact"
                    sx={{
                      bgcolor: "#fbbf24",
                      color: "#1e293b",
                      fontWeight: 600,
                      py: 1.5,
                      px: 4,
                      "&:hover": {
                        bgcolor: "#f59e0b",
                        transform: "translateY(-2px)",
                      },
                    }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={Link}
                    href="/services"
                    sx={{
                      borderColor: "white",
                      color: "white",
                      fontWeight: 600,
                      py: 1.5,
                      px: 4,
                      "&:hover": {
                        bgcolor: "rgba(255, 255, 255, 0.1)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    Our Services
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
                  {/* Placeholder for hero image */}
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      bgcolor: "rgba(255, 255, 255, 0.1)",
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      // border: "2px dashed rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    <Image
                      src={heroImage}
                      alt="Hero Image"
                      fill
                      style={{
                        objectFit: "cover", // or "contain" if you want full image inside box
                        borderRadius: "inherit",
                      }}
                    />
                    {/* <Typography variant="h6" sx={{ opacity: 0.7 }}>
                      Hero Image Placeholder
                    </Typography> */}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: "background.paper" }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={stat.label}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      textAlign: "center",
                      bgcolor: "transparent",
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 2,
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 700,
                        color: "primary.main",
                        mb: 1,
                        fontSize: { xs: "2rem", md: "2.5rem" },
                      }}
                    >
                      {stat.number}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Services Overview Section */}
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
                fontWeight: 700,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2.2rem", md: "3rem" },
              }}
            >
              Our Digital Marketing Services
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
              Comprehensive solutions to elevate your online presence and drive
              measurable results
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} md={6} lg={4} key={service.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    onClick={() => {
                      if (service.link) {
                        router.push(service.link);
                      }
                    }}
                    sx={{
                      height: "100%",
                      p: 3,
                      cursor: service.link ? "pointer" : "default",
                      "&:hover": {
                        transform: service.link ? "translateY(-8px)" : "none",
                        boxShadow: service.link
                          ? theme.shadows[10]
                          : theme.shadows[1],
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <CardContent sx={{ textAlign: "center", p: 0 }}>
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
                        {service.icon}
                      </Avatar>
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                      >
                        {service.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {service.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Why Choose Us Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 600,
                    mb: 3,
                    color: "text.primary",
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  Why Choose DigitalPro?
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ mb: 4, color: "text.secondary", fontWeight: 400 }}
                >
                  We deliver results-driven digital marketing solutions tailored
                  to your business goals.
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <CheckCircleIcon
                          sx={{ color: "primary.main", fontSize: 20 }}
                        />
                        <Typography variant="body1" color="text.secondary">
                          {feature}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Box
                  sx={{
                    height: { xs: 300, md: 400 },
                    position: "relative",
                    bgcolor: "primary.50",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    // border: "2px dashed",
                    borderColor: "primary.200",
                  }}
                >
                  <Image
                    src={whyUs}
                    alt="Why Chose Us Image"
                    fill
                    style={{
                      objectFit: "cover", // or "contain" if you want full image inside box
                      borderRadius: "inherit",
                    }}
                  />
                  {/* <Typography variant="h6" color="text.secondary">
                    Why Choose Us Image
                  </Typography> */}
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Success Stories/Testimonials Section */}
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
                fontWeight: 700,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2.2rem", md: "3rem" },
              }}
            >
              Success Stories That Speak Volumes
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
              See how our Amazon review services have transformed businesses and
              boosted sales for our clients
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {[
              {
                name: "Sarah Johnson",
                business: "Electronics Store Owner",
                image: "SJ",
                testimonial:
                  "DigiGrow increased our product reviews from 12 to 500+ in just 3 months. Our sales jumped by 400% and we're now ranking #1 for our main keywords!",
                results: "400% Sales Increase",
              },
              {
                name: "Michael Chen",
                business: "Home & Kitchen Brand",
                image: "MC",
                testimonial:
                  "The team understood Amazon's algorithm perfectly. They helped us get authentic reviews while staying completely compliant. Best investment we ever made!",
                results: "300% More Visibility",
              },
              {
                name: "Lisa Rodriguez",
                business: "Beauty Products Seller",
                image: "LR",
                testimonial:
                  "Professional service from start to finish. They delivered exactly what they promised - quality reviews that actually converted visitors into buyers.",
                results: "250% Conversion Rate",
              },
            ].map((testimonial, index) => (
              <Grid item xs={12} md={4} key={testimonial.name}>
                <motion.div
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
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: theme.shadows[10],
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Box sx={{ textAlign: "center", mb: 3 }}>
                      <Avatar
                        sx={{
                          bgcolor: "primary.main",
                          color: "white",
                          width: 60,
                          height: 60,
                          mx: "auto",
                          mb: 2,
                          fontSize: "1.5rem",
                          fontWeight: 600,
                        }}
                      >
                        {testimonial.image}
                      </Avatar>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, mb: 0.5 }}
                      >
                        {testimonial.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        {testimonial.business}
                      </Typography>
                      <Box
                        sx={{
                          bgcolor: "success.main",
                          color: "white",
                          px: 2,
                          py: 1,
                          borderRadius: 2,
                          display: "inline-block",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        {testimonial.results}
                      </Box>
                    </Box>
                    <Typography
                      variant="body1"
                      sx={{
                        fontStyle: "italic",
                        color: "text.secondary",
                        textAlign: "center",
                        lineHeight: 1.6,
                      }}
                    >
                      "{testimonial.testimonial}"
                    </Typography>
                    <Box
                      sx={{ display: "flex", justifyContent: "center", mt: 2 }}
                    >
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          sx={{ color: "#ffd700", fontSize: 20 }}
                        />
                      ))}
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Trust Indicators Section */}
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
                fontWeight: 700,
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "2.2rem", md: "3rem" },
              }}
            >
              Why Thousands Trust DigiGrow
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
              Industry-leading guarantees and certifications that ensure your
              success
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {[
              {
                icon: <SecurityIcon sx={{ fontSize: 50 }} />,
                title: "100% Safe & Compliant",
                description:
                  "Amazon TOS compliant processes with zero risk to your account",
              },
              {
                icon: <VerifiedIcon sx={{ fontSize: 50 }} />,
                title: "Verified Reviews Only",
                description:
                  "All reviews come from real, verified Amazon purchasers",
              },
              {
                icon: <AttachMoneyIcon sx={{ fontSize: 50 }} />,
                title: "Money-Back Guarantee",
                description:
                  "Full refund if we don't deliver the promised results",
              },
              {
                icon: <GroupsIcon sx={{ fontSize: 50 }} />,
                title: "500+ Happy Clients",
                description:
                  "Join hundreds of successful Amazon sellers worldwide",
              },
            ].map((trust, index) => (
              <Grid item xs={12} sm={6} md={3} key={trust.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      textAlign: "center",
                      height: "100%",
                      border: "2px solid",
                      borderColor: "primary.100",
                      borderRadius: 3,
                      "&:hover": {
                        borderColor: "primary.main",
                        transform: "translateY(-4px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Box sx={{ color: "primary.main", mb: 2 }}>
                      {trust.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                    >
                      {trust.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {trust.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Industry Expertise Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 600,
                    mb: 3,
                    color: "text.primary",
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  Amazon Marketplace Experts
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 4,
                    color: "text.secondary",
                    fontWeight: 400,
                    lineHeight: 1.6,
                  }}
                >
                  Our deep understanding of Amazon's complex ecosystem gives you
                  the competitive edge you need to succeed in the world's
                  largest marketplace.
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  {[
                    {
                      title: "Algorithm Mastery",
                      description:
                        "We understand how Amazon's A10 algorithm works and optimize reviews accordingly",
                    },
                    {
                      title: "Compliance Experts",
                      description:
                        "Stay 100% compliant with Amazon's ever-changing terms of service",
                    },
                    {
                      title: "Category Specialists",
                      description:
                        "Expertise across all major Amazon categories and marketplaces",
                    },
                    {
                      title: "Data-Driven Approach",
                      description:
                        "Every strategy is backed by comprehensive market research and analysis",
                    },
                  ].map((expertise, index) => (
                    <motion.div
                      key={expertise.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 2,
                        }}
                      >
                        <AssessmentIcon
                          sx={{ color: "primary.main", fontSize: 28, mt: 0.5 }}
                        />
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, mb: 1 }}
                          >
                            {expertise.title}
                          </Typography>
                          <Typography variant="body1" color="text.secondary">
                            {expertise.description}
                          </Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Grid container spacing={3}>
                  {[
                    { title: "5+ Years", subtitle: "Amazon Experience" },
                    { title: "10,000+", subtitle: "Reviews Delivered" },
                    { title: "98%", subtitle: "Account Safety Rate" },
                    { title: "24/7", subtitle: "Expert Support" },
                  ].map((stat, index) => (
                    <Grid item xs={6} key={stat.title}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Paper
                          elevation={3}
                          sx={{
                            p: 3,
                            textAlign: "center",
                            bgcolor: "primary.50",
                            border: "2px solid",
                            borderColor: "primary.200",
                            "&:hover": {
                              transform: "translateY(-4px)",
                              borderColor: "primary.main",
                            },
                            transition: "all 0.3s ease",
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{
                              fontWeight: 700,
                              color: "primary.main",
                              mb: 1,
                            }}
                          >
                            {stat.title}
                          </Typography>
                          <Typography variant="body1" color="text.secondary">
                            {stat.subtitle}
                          </Typography>
                        </Paper>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
      {/* Why We Are Best Digital Marketing Company Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "grey.50" }}>
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Box sx={{ textAlign: "center", mb: 8 }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  color: "text.primary",
                  fontSize: { xs: "2.2rem", md: "3rem" },
                }}
              >
                Why We Are the Best Digital Marketing Company?
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: "text.secondary",
                  maxWidth: 800,
                  mx: "auto",
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                DigiGrow stands as a beacon of innovation and effectiveness,
                providing comprehensive digital marketing solutions tailored to
                meet your unique business needs
              </Typography>
            </Box>
          </motion.div>

          <Grid container spacing={4}>
            {[
              {
                icon: <SpeedIcon sx={{ fontSize: 40 }} />,
                title: "Always On Time",
                description:
                  "At DigiGrow, we value your time. Every project is delivered promptly without compromising on quality-ensuring your business stays ahead in the fast-moving digital world.",
                color: "primary",
              },
              {
                icon: <AttachMoneyIcon sx={{ fontSize: 40 }} />,
                title: "Reasonable Pricing",
                description:
                  "We believe premium digital marketing doesn’t have to come with a premium price tag. Our cost-effective solutions guarantee maximum ROI while maintaining top-notch standards.",
                color: "success",
              },
              {
                icon: <AnalyticsIcon sx={{ fontSize: 40 }} />,
                title: "Accurate Reporting",
                description:
                  "Transparency is our strength. With clear, data-driven reports and actionable insights, you’ll always know exactly how your campaigns are performing and where your growth is headed.",
                color: "info",
              },
              {
                icon: <VerifiedIcon sx={{ fontSize: 40 }} />,
                title: "Quality Work",
                description:
                  "Excellence is at the heart of everything we do. From strategy to execution, we deliver results-driven campaigns that elevate your brand and exceed expectations.",
                color: "warning",
              },
              {
                icon: <SecurityIcon sx={{ fontSize: 40 }} />,
                title: "24/7 Availability",
                description:
                  "Your business doesn’t stop, and neither do we. Our team is available around the clock to support your brand, address concerns, and keep your digital presence thriving.",
                color: "error",
              },
              {
                icon: <PeopleIcon sx={{ fontSize: 40 }} />,
                title: "Client Oriented",
                description:
                  "Your success is our success. We work hand-in-hand with you, tailoring strategies that align with your goals and ensuring you’re at the center of every decision we make.",
                color: "secondary",
              },
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={feature.title}>
                <motion.div
                  style={{ height: "100%" }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      height: "100%",
                      textAlign: "center",
                      bgcolor: "white",
                      border: "2px solid",
                      borderColor: `${feature.color}.100`,
                      borderRadius: 3,
                      position: "relative",
                      "&:hover": {
                        transform: "translateY(-12px)",
                        boxShadow: theme.shadows[12],
                        borderColor: `${feature.color}.main`,
                        "& .icon-container": {
                          transform: "scale(1.1) rotate(5deg)",
                          bgcolor: `${feature.color}.main`,
                        },
                      },
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  >
                    <Box
                      className="icon-container"
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: `${feature.color}.50`,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 3,
                        color: `${feature.color}.main`,
                        transition: "all 0.3s ease",
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 600,
                        mb: 2,
                        color: "text.primary",
                        lineHeight: 1.3,
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.6,
                        fontSize: "1rem",
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Box sx={{ textAlign: "center", mt: 8 }}>
              <Paper
                elevation={8}
                sx={{
                  p: 6,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 4,
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                  },
                }}
              >
                <Box sx={{ position: "relative", zIndex: 2 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: "1.8rem", md: "2.2rem" },
                    }}
                  >
                    98% of Our Clients Recommend Us
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 4,
                      opacity: 0.9,
                      fontWeight: 400,
                      maxWidth: 600,
                      mx: "auto",
                    }}
                  >
                    We build effective strategies to help you reach customers
                    and prospects across the entire digital landscape with
                    measurable results
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                    >
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          sx={{ color: "#ffd700", fontSize: 28 }}
                        />
                      ))}
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      4.9/5 Client Satisfaction
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    size="large"
                    component={Link}
                    href="/contact"
                    sx={{
                      bgcolor: "white",
                      color: "primary.main",
                      fontWeight: 700,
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
                    Start Your Success Story
                  </Button>
                </Box>
              </Paper>
            </Box>
          </motion.div>
        </Container>
      </Box>
      {/* CTA Section */}
      {/* <Box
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
                Ready to Dominate Amazon?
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
                Join thousands of successful sellers who trust our Amazon review
                services. Get your free consultation and custom strategy today!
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
                  component={Link}
                  href="/amazon-review-service"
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
                  Learn More
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box> */}
    </>
  );
};

export default HomePage;
