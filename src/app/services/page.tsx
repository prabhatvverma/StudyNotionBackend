"use client";
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  useTheme,
} from "@mui/material";
import {
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  RateReview as RateReviewIcon,
  DesignServices as DesignServicesIcon,
  Analytics as AnalyticsIcon,
  Email as EmailIcon,
  Web as WebIcon,
  CheckCircle as CheckIcon,
  ArrowForward as ArrowForwardIcon,
  Palette as PaletteIcon,
  PhotoLibrary as PhotoLibraryIcon,
  Description as DescriptionIcon,
  Image as ImageIcon,
  Brush as BrushIcon,
  DevicesOutlined as DevicesOutlinedIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ServicesPage: React.FC = () => {
  const theme = useTheme();
  const router = useRouter();

  const services = [
    {
      icon: <RateReviewIcon sx={{ fontSize: 50 }} />,
      title: "Amazon Product Review Service",
      shortDescription:
        "Boost your Amazon product rankings with authentic, high-quality reviews that drive sales.",
      description:
        "Enhance your Amazon presence with our professional review services. We help you acquire authentic, verified reviews from real customers to improve your product rankings, build trust, and significantly increase your sales performance on Amazon.",
      features: [
        "Verified Review Acquisition",
        "Amazon Free Product Testing",
        "Review Monitoring & Analysis",
        "Customer Engagement Strategy",
        "Review Optimization",
        "Performance Reporting & Insights",
      ],
      // pricing: "Starting from $899/month",
      gradient: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
      link: "/amazon-review-service",
    },
    {
      icon: <SearchIcon sx={{ fontSize: 50 }} />,
      title: "SEO Optimization",
      shortDescription:
        "Boost your search rankings and organic traffic with our proven SEO strategies.",
      description:
        "Our comprehensive SEO services help your website rank higher in search engine results, driving more organic traffic and increasing your online visibility. We use white-hat techniques and data-driven strategies to ensure long-term success.",
      features: [
        "Keyword Research & Analysis",
        "On-Page SEO Optimization",
        "Technical SEO Audits",
        "Link Building Strategy",
        "Local SEO Services",
        "SEO Performance Reporting",
      ],
      // pricing: "Starting from $999/month",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    // {
    //   icon: <PeopleIcon sx={{ fontSize: 50 }} />,
    //   title: "Social Media Marketing",
    //   shortDescription:
    //     "Engage your audience and build brand awareness across all social platforms.",
    //   description:
    //     "Build a strong social media presence that connects with your audience and drives engagement. Our social media experts create compelling content and manage your brand across all major platforms.",
    //   features: [
    //     "Social Media Strategy Development",
    //     "Content Creation & Curation",
    //     "Community Management",
    //     "Social Media Advertising",
    //     "Influencer Collaboration",
    //     "Performance Analytics",
    //   ],
    //   pricing: "Starting from $799/month",
    //   gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    // },

    {
      icon: <PaletteIcon sx={{ fontSize: 50 }} />,
      title: "🎨 Graphic Design Services",
      shortDescription:
        "Make Your Brand Look Amazing with creative and eye-catching graphics.",
      description:
        "247 DigiGrow is a results-driven digital marketing team focused on boosting your business growth. Recognized as one of the top digital marketing companies in India, we specialize in strategies that deliver measurable success.",
      features: [
        "🎯 Logo Design - Unique logos that reflect your brand identity",
        "📱 Social Media Graphics - Engaging posts and ads for Instagram, Facebook, LinkedIn, and more",
        "📊 Flyers & Brochures - Attractive designs to promote your products and services",
        "🖼 Website Banners & Graphics - Clean and professional banners that make your website look great",
        "🎨 Custom Illustrations - Creative illustrations tailored to your business story",
        "✨ Creative designs that catch the eye",
        "⚡ Fast delivery, no delays",
        "👍 Affordable & great value for money",
        "✅ 100% Satisfaction Guaranteed",
      ],
      // pricing: "Affordable rates - Call for quote",
      gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    },
    {
      icon: <DevicesOutlinedIcon sx={{ fontSize: 50 }} />,
      title: "🌐 Web & App Development",
      shortDescription:
        "Build fast, secure, and scalable websites & apps that grow your business online.",
      description:
        "247 DigiGrow offers cutting-edge web and mobile app development services tailored to your business needs. Our expert developers craft responsive, high-performance digital solutions that engage users and drive conversions.",
      features: [
        "💻 Website Development - Stunning, responsive, and SEO-friendly websites",
        "📱 Mobile App Development - Android & iOS apps with seamless performance",
        "⚙️ Full-Stack Solutions - From front-end design to back-end architecture",
        "🚀 E-commerce Development - Custom online stores that boost sales",
        "🧩 API Integration - Smooth connectivity across your digital platforms",
        "🔒 Secure & Optimized - Fast-loading and fully secure systems",
        "⚡ Quick turnaround time with agile delivery",
        "💬 Ongoing maintenance & support",
        "✅ 100% Client Satisfaction Guaranteed",
      ],
      // pricing: "Custom packages - Contact us for details",
      gradient: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
    },

    // {
    //   icon: <TrendingUpIcon sx={{ fontSize: 50 }} />,
    //   title: "Content Marketing",
    //   shortDescription:
    //     "Drive engagement with compelling content that tells your brand story.",
    //   description:
    //     "Create valuable, relevant content that attracts and engages your target audience. Our content marketing strategies help establish your brand as a thought leader in your industry.",
    //   features: [
    //     "Content Strategy Development",
    //     "Blog Writing & Management",
    //     "Video Content Creation",
    //     "Infographic Design",
    //     "Content Distribution",
    //     "Performance Measurement",
    //   ],
    //   pricing: "Starting from $899/month",
    //   gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    // },
    // {
    //   icon: <AnalyticsIcon sx={{ fontSize: 50 }} />,
    //   title: "Analytics & Reporting",
    //   shortDescription:
    //     "Track performance and optimize campaigns with detailed insights.",
    //   description:
    //     "Make data-driven decisions with comprehensive analytics and reporting. We provide detailed insights into your digital marketing performance and actionable recommendations for improvement.",
    //   features: [
    //     "Google Analytics Setup",
    //     "Custom Dashboard Creation",
    //     "Performance Tracking",
    //     "Conversion Analysis",
    //     "Monthly Reporting",
    //     "Strategy Recommendations",
    //   ],
    //   pricing: "Starting from $599/month",
    //   gradient: "linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)",
    // },
    // {
    //   icon: <EmailIcon sx={{ fontSize: 50 }} />,
    //   title: "Email Marketing",
    //   shortDescription:
    //     "Build lasting relationships with targeted email campaigns.",
    //   description:
    //     "Nurture leads and retain customers with strategic email marketing campaigns. We create personalized email sequences that drive engagement and conversions.",
    //   features: [
    //     "Email Campaign Strategy",
    //     "List Building & Segmentation",
    //     "Automated Email Sequences",
    //     "Newsletter Design",
    //     "A/B Testing",
    //     "Performance Analytics",
    //   ],
    //   pricing: "Starting from $699/month",
    //   gradient: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
    // },
    // {
    //   icon: <WebIcon sx={{ fontSize: 50 }} />,
    //   title: "Digital Strategy Consulting",
    //   shortDescription:
    //     "Comprehensive digital marketing strategy tailored to your business goals.",
    //   description:
    //     "Get expert guidance on your overall digital marketing strategy. We analyze your current position and create a comprehensive roadmap for digital success.",
    //   features: [
    //     "Digital Marketing Audit",
    //     "Competitor Analysis",
    //     "Strategy Development",
    //     "Goal Setting & KPIs",
    //     "Implementation Roadmap",
    //     "Ongoing Consultation",
    //   ],
    //   pricing: "Starting from $1,999/month",
    //   gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    // },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Analysis",
      description:
        "We start by understanding your business, goals, and current digital presence.",
    },
    {
      step: "02",
      title: "Strategy Development",
      description:
        "Create a customized digital marketing strategy based on our analysis.",
    },
    {
      step: "03",
      title: "Implementation",
      description:
        "Execute the strategy with our expert team and proven methodologies.",
    },
    {
      step: "04",
      title: "Monitor & Optimize",
      description:
        "Continuously track performance and optimize for better results.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0aa849 0%, #0d9b4f 100%)",
          color: "white",
          py: { xs: 6, md: 8 },
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>\')',
            opacity: 0.3,
          },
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
                position: "relative",
                zIndex: 1,
              }}
            >
              Our{" "}
              <Box component="span" sx={{ color: "#ffd700" }}>
                Services
              </Box>
            </Typography>
            <Typography
              variant="h5"
              sx={{
                opacity: 0.9,
                fontWeight: 300,
                maxWidth: 600,
                mx: "auto",
                fontSize: { xs: "1.25rem", md: "1.5rem" },
                mb: 4,
                position: "relative",
                zIndex: 1,
              }}
            >
              Professional digital solutions to grow your business
            </Typography>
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
              Get Free Consultation
            </Button>
          </motion.div>
        </Container>
      </Box>

      {/* Services Grid */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} md={6} lg={6} key={service.title}>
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
                      position: "relative",
                      overflow: "hidden",
                      cursor: "pointer",
                      "&:hover": {
                        transform: "translateY(-10px)",
                        boxShadow: theme.shadows[20],
                      },
                      "&:hover .service-overlay": {
                        opacity: 1,
                      },
                      "&:hover .service-icon": {
                        transform: "scale(1.1) rotate(5deg)",
                      },
                      transition: "all 0.4s ease",
                    }}
                  >
                    {/* Background Gradient Overlay */}
                    <Box
                      className="service-overlay"
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: service.gradient,
                        opacity: 0,
                        transition: "opacity 0.4s ease",
                        zIndex: 0,
                      }}
                    />

                    <CardContent sx={{ p: 4, position: "relative", zIndex: 1 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          mb: 3,
                        }}
                      >
                        <Avatar
                          className="service-icon"
                          sx={{
                            bgcolor: "primary.main",
                            color: "white",
                            width: 80,
                            height: 80,
                            mr: 3,
                            transition: "all 0.4s ease",
                          }}
                        >
                          {service.icon}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 600,
                              mb: 1,
                              color: "text.primary",
                              fontSize: { xs: "1.5rem", md: "1.75rem" },
                            }}
                          >
                            {service.title}
                          </Typography>
                          {/* <Chip
                            label={service.pricing}
                            color="primary"
                            sx={{ fontWeight: 600 }}
                          /> */}
                        </Box>
                      </Box>

                      <Typography
                        variant="body1"
                        sx={{ mb: 3, lineHeight: 1.7, color: "text.secondary" }}
                      >
                        {service.description}
                      </Typography>

                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                      >
                        What's Included:
                      </Typography>

                      <List dense sx={{ mb: 3 }}>
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <ListItem key={feature} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckIcon
                                sx={{ color: "primary.main", fontSize: 20 }}
                              />
                            </ListItemIcon>
                            <ListItemText
                              primary={feature}
                              sx={{
                                "& .MuiListItemText-primary": {
                                  fontSize: "0.9rem",
                                },
                              }}
                            />
                          </ListItem>
                        ))}
                        {service.features.length > 4 && (
                          <ListItem sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckIcon
                                sx={{ color: "primary.main", fontSize: 20 }}
                              />
                            </ListItemIcon>
                            <ListItemText
                              primary={`+${
                                service.features.length - 4
                              } more features`}
                              sx={{
                                "& .MuiListItemText-primary": {
                                  fontSize: "0.9rem",
                                  fontStyle: "italic",
                                  color: "text.secondary",
                                },
                              }}
                            />
                          </ListItem>
                        )}
                      </List>

                      <Button
                        variant="outlined"
                        fullWidth
                        component={Link}
                        href="/contact"
                        sx={{
                          fontWeight: 600,
                          borderWidth: 2,
                          py: 1.5,
                          "&:hover": {
                            borderWidth: 2,
                            transform: "translateY(-2px)",
                          },
                        }}
                        endIcon={<ArrowForwardIcon />}
                      >
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Process Section */}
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
              Our Process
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
              A proven methodology that delivers consistent results
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {processSteps.map((step, index) => (
              <Grid item xs={12} sm={6} md={3} key={step.step}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Box
                    sx={{
                      textAlign: "center",
                      p: 3,
                      height: "100%",
                      position: "relative",
                    }}
                  >
                    <Typography
                      variant="h2"
                      sx={{
                        fontWeight: 700,
                        color: "primary.main",
                        opacity: 0.2,
                        fontSize: "4rem",
                        position: "absolute",
                        top: -15,
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 0,
                      }}
                    >
                      {step.step}
                    </Typography>
                    <Box sx={{ position: "relative", zIndex: 1, pt: 4 }}>
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                      >
                        {step.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ lineHeight: 1.7 }}
                      >
                        {step.description}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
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
                Ready to Get Started?
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  fontWeight: 300,
                  maxWidth: 600,
                  mx: "auto",
                }}
              >
                📞 Ready to boost your brand's image?
                <br />
                👉 Call us at +917007728097 or ✉ Email us at
                247digigrow@gmail.com for a free design consultation.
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
                    px: 4,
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
                  href="/about"
                  sx={{
                    borderColor: "white",
                    color: "white",
                    fontWeight: 600,
                    py: 2,
                    px: 4,
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.1)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Learn About Us
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </>
  );
};

export default ServicesPage;
