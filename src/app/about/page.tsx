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
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import {
  Visibility as VisionIcon,
  Flag as MissionIcon,
  People as TeamIcon,
  Star as StarIcon,
  CheckCircle as CheckIcon,
  TrendingUp as GrowthIcon,
  Lightbulb as InnovationIcon,
  Handshake as PartnershipIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import type { Metadata } from "next";
import Image from "next/image";
import companyStore from "../../../public/companyStory.png";
import achievement from "../../../public/achivments.png";
const AboutPage: React.FC = () => {
  const theme = useTheme();

  const values = [
    {
      icon: <InnovationIcon sx={{ fontSize: 40 }} />,
      title: "Innovation",
      description:
        "We embrace cutting-edge technologies and creative strategies to deliver exceptional results.",
    },
    {
      icon: <GrowthIcon sx={{ fontSize: 40 }} />,
      title: "Growth-Focused",
      description:
        "Every strategy we implement is designed to drive measurable growth for your business.",
    },
    {
      icon: <PartnershipIcon sx={{ fontSize: 40 }} />,
      title: "Partnership",
      description:
        "We work as an extension of your team, building long-term relationships based on trust.",
    },
  ];

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      experience: "10+ years",
      image: "/placeholder-avatar.jpg",
      description:
        "Digital marketing strategist with extensive experience in scaling businesses.",
    },
    {
      name: "Michael Chen",
      role: "Head of SEO",
      experience: "8+ years",
      image: "/placeholder-avatar.jpg",
      description:
        "SEO expert specializing in technical optimization and content strategy.",
    },
    {
      name: "Emily Rodriguez",
      role: "Social Media Manager",
      experience: "6+ years",
      image: "/placeholder-avatar.jpg",
      description:
        "Social media strategist focused on building engaging brand communities.",
    },
    {
      name: "David Thompson",
      role: "PPC Specialist",
      experience: "7+ years",
      image: "/placeholder-avatar.jpg",
      description:
        "Performance marketing expert with proven track record in ROI optimization.",
    },
  ];

  const achievements = [
    "Over 500 satisfied clients across various industries",
    "Achieved average 300% increase in organic traffic",
    "95% client retention rate over the past 3 years",
    "Managed over $10M in advertising spend",
    "Generated over 50,000 qualified leads for clients",
    'Won "Digital Marketing Agency of the Year" 2023',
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
              About{" "}
              <Box component="span" sx={{ color: "#fbbf24" }}>
                DigitalPro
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
              We are passionate digital marketing experts dedicated to helping
              businesses thrive in the ever-evolving digital landscape.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Our Story Section */}
      <Box sx={{ py: { xs: 8, md: 12 } }}>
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
                  Our Story
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  Founded in 2019, DigitalPro began as a vision to bridge the
                  gap between traditional marketing and the digital revolution.
                  Our founders, having witnessed countless businesses struggle
                  to establish their online presence, decided to create a
                  company that would democratize digital marketing success.
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  What started as a small team of passionate marketers has grown
                  into a full-service digital marketing agency serving clients
                  across the globe. We've helped businesses of all sizes - from
                  startups to Fortune 500 companies - achieve their digital
                  marketing goals.
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                  Today, we continue to evolve with the digital landscape,
                  staying ahead of trends and technologies to ensure our clients
                  always have a competitive edge. Our approach combines
                  data-driven strategies with creative excellence to deliver
                  results that matter.
                </Typography>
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
                    position: "relative",
                    height: { xs: 300, md: 400 },
                    bgcolor: "primary.50",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    // border: "2px dashed",
                    // borderColor: "primary.200",
                  }}
                >
                  {/* <Typography variant="h6" color="text.secondary">
                    Company Story Image
                  </Typography> */}

                  <Image
                    src={companyStore}
                    alt="company Story Image"
                    fill
                    style={{
                      objectFit: "cover", // or "contain" if you want full image inside box
                      borderRadius: "inherit",
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Mission & Vision Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: "100%",
                    p: 4,
                    textAlign: "center",
                    border: "2px solid",
                    borderColor: "primary.main",
                    borderRadius: 4,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: "primary.main",
                      width: 80,
                      height: 80,
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    <MissionIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 600, mb: 3, color: "text.primary" }}
                  >
                    Our Mission
                  </Typography>
                  <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                    To empower businesses with innovative digital marketing
                    strategies that drive growth, enhance brand visibility, and
                    create meaningful connections with their target audience. We
                    strive to be the catalyst that transforms our clients'
                    digital presence into a competitive advantage.
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: "100%",
                    p: 4,
                    textAlign: "center",
                    border: "2px solid",
                    borderColor: "secondary.main",
                    borderRadius: 4,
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
                    <VisionIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 600, mb: 3, color: "text.primary" }}
                  >
                    Our Vision
                  </Typography>
                  <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                    To be the world's most trusted digital marketing partner,
                    known for our unwavering commitment to client success,
                    innovative solutions, and transparent communication. We
                    envision a future where every business, regardless of size,
                    has access to world-class digital marketing expertise.
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Our Values Section */}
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
              Our Core Values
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
              The principles that guide everything we do
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} md={4} key={value.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      p: 4,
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
                        width: 80,
                        height: 80,
                        mx: "auto",
                        mb: 3,
                      }}
                    >
                      {value.icon}
                    </Avatar>
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ lineHeight: 1.7 }}
                    >
                      {value.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Achievements Section */}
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
                  Our Achievements
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ mb: 4, color: "text.secondary", fontWeight: 400 }}
                >
                  Milestones that reflect our commitment to excellence
                </Typography>
                <List>
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <ListItem sx={{ px: 0 }}>
                        <ListItemIcon>
                          <StarIcon sx={{ color: "primary.main" }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={achievement}
                          sx={{
                            "& .MuiListItemText-primary": { fontWeight: 500 },
                          }}
                        />
                      </ListItem>
                    </motion.div>
                  ))}
                </List>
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
                    bgcolor: "secondary.50",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    // border: "2px dashed",
                    // borderColor: "secondary.200",
                  }}
                >
                  {/* <Typography variant="h6" color="text.secondary">
                    Achievements Image
                  </Typography> */}
                  <Image
                    src={achievement}
                    alt="achievement Story Image"
                    fill
                    style={{
                      objectFit: "cover", // or "contain" if you want full image inside box
                      borderRadius: "inherit",
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Team Section */}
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
              Meet Our Team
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
              The experts behind your digital marketing success
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={member.name}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      textAlign: "center",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: theme.shadows[10],
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Box sx={{ p: 3 }}>
                      <Avatar
                        sx={{
                          width: 120,
                          height: 120,
                          mx: "auto",
                          mb: 2,
                          bgcolor: "primary.main",
                          fontSize: "3rem",
                        }}
                      >
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </Avatar>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
                      >
                        {member.name}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{ color: "primary.main", mb: 1, fontWeight: 500 }}
                      >
                        {member.role}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "secondary.main", mb: 2, fontWeight: 500 }}
                      >
                        {member.experience}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ lineHeight: 1.6 }}
                      >
                        {member.description}
                      </Typography>
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default AboutPage;
