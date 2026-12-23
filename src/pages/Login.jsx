import React from 'react';
import { Link } from 'react-router-dom';
import { toStyle } from '../lib/toStyle.js';
import Header2 from '../components/Header2.jsx';
import Footer2 from '../components/Footer2.jsx';

/* eslint-disable */
class Login extends React.Component {
renderVals() { return {}; }

render() {
const v = this.renderVals ? this.renderVals() : {};
return (<div className="pg-Login"><div style={{"fontFamily":"Montserrat, sans-serif","color":"#282828","background":"#FFFDF8","width":"100%"}}><Header2  /><section style={{"padding":"64px 24px 88px","background":"#F4EEDF"}}><div style={{"maxWidth":"460px","margin":"0 auto","background":"#fff","borderRadius":"22px","padding":"40px 36px","display":"flex","flexDirection":"column","gap":"20px","boxShadow":"0 10px 30px rgba(30,59,44,0.08)","textAlign":"center"}}><span style={{"fontFamily":"Caveat, cursive","fontSize":"28px","fontWeight":"700","color":"#A8842F","marginBottom":"-14px"}}>{"welcome back"}</span><h1 style={{"margin":"0","fontSize":"28px","fontWeight":"800","color":"#1E3B2C"}}>{"Login To Your Account"}</h1><p style={{"margin":"0","fontSize":"13px","color":"#5E5A50","fontWeight":"500"}}>{"Track orders, save addresses and reorder in one tap."}</p><form style={{"display":"flex","flexDirection":"column","gap":"16px","textAlign":"left"}}><label style={{"display":"flex","flexDirection":"column","gap":"6px","fontSize":"12px","fontWeight":"700","color":"#4A463D"}}>{"Mobile Number "}<div style={{"display":"flex","border":"1.5px solid #D9CDB0","borderRadius":"999px","overflow":"hidden","minHeight":"50px"}}><span style={{"padding":"0 16px","display":"flex","alignItems":"center","fontWeight":"700","background":"#F4EEDF","fontSize":"14px"}}>{"+91"}</span><input inputMode="numeric" defaultValue="98XXX XXXXX" style={{"flex":"1","minWidth":"0","border":"0","padding":"0 16px","fontFamily":"Montserrat, sans-serif","fontSize":"15px","fontWeight":"600"}} /></div></label><fieldset style={{"border":"0","padding":"0","margin":"0","display":"flex","flexDirection":"column","gap":"8px"}}><legend style={{"fontSize":"12px","fontWeight":"700","color":"#4A463D","marginBottom":"8px"}}>{"Enter OTP sent on WhatsApp"}</legend><div style={{"display":"flex","gap":"8px","justifyContent":"space-between"}}><input className="otp" aria-label="Digit 1" defaultValue="4" /><input className="otp" aria-label="Digit 2" defaultValue="8" /><input className="otp" aria-label="Digit 3" defaultValue="2" /><input className="otp" aria-label="Digit 4" /><input className="otp" aria-label="Digit 5" /><input className="otp" aria-label="Digit 6" /></div><span style={{"fontSize":"12px","fontWeight":"600","color":"#5E5A50"}}>{"Resend OTP in 0:24"}</span></fieldset><Link to="/account" style={{"minHeight":"52px","borderRadius":"999px","background":"#1E3B2C","color":"#F3E2A9","display":"flex","alignItems":"center","justifyContent":"center","fontWeight":"800","fontSize":"15px","textDecoration":"none"}}>{"Verify and Login"}</Link></form><span style={{"fontSize":"11px","color":"#5E5A50"}}>{"By continuing, you agree to our Terms and Privacy Policy."}</span></div></section><Footer2  /></div></div>);
}
}

export default Login;
