import React, { useState } from "react";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Signup Data:", formData);
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.logo}>ZERODHA</h1>
                <p style={styles.subtitle}>Open a free demat and trading account</p>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <button type="submit" style={styles.button}>
                        Sign Up
                    </button>
                </form>

                <p style={styles.footerText}>
                    Already have an account?{" "}
                    <span style={styles.link}>Login</span>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        fontFamily: "Arial, sans-serif",
    },
    card: {
        width: "380px",
        backgroundColor: "#ffffff",
        padding: "32px",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
    },
    logo: {
        color: "#387ed1",
        fontSize: "28px",
        fontWeight: "700",
        marginBottom: "8px",
    },
    subtitle: {
        color: "#555",
        fontSize: "14px",
        marginBottom: "24px",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "14px",
    },
    input: {
        padding: "12px",
        fontSize: "14px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        outline: "none",
    },
    button: {
        marginTop: "10px",
        padding: "12px",
        fontSize: "15px",
        backgroundColor: "#387ed1",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
    },
    footerText: {
        marginTop: "18px",
        fontSize: "13px",
        color: "#555",
    },
    link: {
        color: "#387ed1",
        cursor: "pointer",
        fontWeight: "500",
    },
};

export default Signup;
