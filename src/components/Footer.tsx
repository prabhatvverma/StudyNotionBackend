"use client";
import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  IconButton,
  Link as MuiLink,
  Divider,
} from "@mui/material";
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Logo from "public/Logo.png";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook />, url: "#", name: "Facebook" },
    { icon: <Twitter />, url: "#", name: "Twitter" },
    { icon: <Instagram />, url: "#", name: "Instagram" },
    { icon: <LinkedIn />, url: "#", name: "LinkedIn" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    { name: "Amazon Product Review Service", path: "/amazon-review-service" },
    { name: "SEO Optimization", path: "/" },
    // { name: "Social Media Marketing", path: "/" },
    // { name: "PPC Advertising", path: "/" },
    // { name: "Content Marketing", path: "/" },
    { name: "Web Design", path: "/" },
    { name: "Web Development", path: "/web-developmen" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.paper",
        py: { xs: 4, md: 6 },
        mt: "auto",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <Image
                  src={Logo}
                  alt="Company Logo"
                  width={120}
                  height={120}
                  style={{
                    borderRadius: "20px",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Typography variant="body2" sx={{ mb: 3, maxWidth: 300 }}>
                247 DigiGrow is a results-driven digital marketing team focused
                on boosting your business growth. Recognized as one of the top
                digital marketing companies in India, we specialize in
                strategies that deliver measurable success.
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                {socialLinks.map((social) => (
                  <IconButton
                    key={social.name}
                    href={social.url}
                    color="primary"
                    size="small"
                    sx={{
                      bgcolor: "primary.50",
                      "&:hover": {
                        bgcolor: "primary.main",
                        color: "white",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
              >
                Quick Links
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {quickLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        "&:hover": {
                          color: "primary.main",
                          cursor: "pointer",
                        },
                        transition: "color 0.3s ease",
                      }}
                    >
                      {link.name}
                    </Typography>
                  </Link>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Services */}
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
              >
                Our Services
              </Typography>
              {/* <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {services.map((service) => (
                  <Typography
                    key={service}
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      "&:hover": {
                        color: "primary.main",
                        cursor: "pointer",
                      },
                      transition: "color 0.3s ease",
                    }}
                  >
                    {service}
                  </Typography>
                ))}
              </Box> */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {services.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        "&:hover": {
                          color: "primary.main",
                          cursor: "pointer",
                        },
                        transition: "color 0.3s ease",
                      }}
                    >
                      {link.name}
                    </Typography>
                  </Link>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 2, color: "text.primary" }}
              >
                Get In Touch
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Email sx={{ color: "primary.main", fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    247digigrow@gmail.com
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Phone sx={{ color: "primary.main", fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    +917007728097
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                  <LocationOn sx={{ color: "primary.main", fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    123 Digital Street,
                    <br />
                    Marketing City, MC 12345
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "center", md: "flex-start" },
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              © {currentYear} DigiTech. All rights reserved.
            </Typography>
            <Box sx={{ display: "flex", gap: 3 }}>
              <MuiLink
                component="button"
                variant="body2"
                color="text.secondary"
                sx={{
                  textDecoration: "none",
                  "&:hover": { color: "primary.main" },
                  transition: "color 0.3s ease",
                }}
              >
                Privacy Policy
              </MuiLink>
              <MuiLink
                component="button"
                variant="body2"
                color="text.secondary"
                sx={{
                  textDecoration: "none",
                  "&:hover": { color: "primary.main" },
                  transition: "color 0.3s ease",
                }}
              >
                Terms of Service
              </MuiLink>
              <MuiLink
                component="button"
                variant="body2"
                color="text.secondary"
                sx={{
                  textDecoration: "none",
                  "&:hover": { color: "primary.main" },
                  transition: "color 0.3s ease",
                }}
              >
                Cookie Policy
              </MuiLink>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;
