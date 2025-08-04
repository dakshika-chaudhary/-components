"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import feather from "feather-icons";
import "./sidebar.css";

const Sidebar = ({isOpen, onClose }) => {
    const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    feather.replace();
  }, []);

   const handleToggle = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <>
      {isOpen && <div className="sidebar" onClick={onClose}></div>}

       <div className={`page-sidebar-inner ${isOpen ? "open" : ""}`}>
        {/* <div className="sidebar-close-btn" onClick={onClose}>
          ×
        </div> */}

    
      <div className="page-sidebar-menu">
        <ul className="accordion-menu">
          {/* Dashboard */}
          <li className="open active">
            <Link href="">
              <i data-feather="home"></i>
              <span >Dashboard</span>
              <i className="accordion-icon fa fa-angle-left"></i>
            </Link>
            <ul className="sub-menu" style={{ display: "block" }}>
              <li>
            <a href="/templates/ecommerce" target="_blank">Ecommerce</a>
          </li>
          <li>
            <a href="/templates/cryptocurrency" target="_blank">Cryptocurrency</a>
          </li>
          <li>
            <a href="/templates/helpdesk" target="_blank">Helpdesk</a>
          </li>
          <li>
            <a href="/templates/project" target="_blank">Project</a>
          </li>
          <li>
            <a href="/templates/server" target="_blank">Server</a>
          </li>
          <li>
            <a href="/templates/education" target="_blank">Education</a>
          </li>
          <li>
            <a href="/templates/event" target="_blank">Event</a>
          </li>
          <li>
            <a href="/templates/social" target="_blank">Social</a>
          </li>
            </ul>
          </li>

          {/* Mailbox */}
          <li>
            <Link href="">
              <i data-feather="mail"></i>
              <span>Mailbox</span>
              <span className="badge badge-warning ft-right">10+</span>
            </Link>
            <ul className="sub-menu">
              <li><Link href="/mailbox">Inbox</Link></li>
              <li><Link href="/mailbox-message">View Mail</Link></li>
              <li><Link href="/mailbox-compose">Compose Mail</Link></li>
            </ul>
          </li>

          {/* Widgets */}
          <li>
            <Link href="/widgets">
              <i data-feather="layout"></i>
              <span>Widgets</span>
              <span className="badge badge-info ft-right">Hot</span>
            </Link>
          </li>

          {/* Divider */}
          <li className="menu-divider mg-y-20-force"></li>
          <li className="mg-20-force menu-elements">Elements</li>

          {/* UI Elements */}
        <li className={openIndex === 0 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(0)}>
    <i data-feather="grid"></i>
    <span>UI Elements</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>

            <ul className="sub-menu">
              <li><Link href="/ui-card">Card</Link></li>
              <li><Link href="/ui-alert">Alerts</Link></li>
              <li><Link href="/ui-button">Buttons</Link></li>
              <li><Link href="/ui-badge">Badges</Link></li>
              <li><Link href="/ui-typography">Typography</Link></li>
              <li><Link href="/ui-notification">Notifications</Link></li>
              <li><Link href="/ui-modal">Modals</Link></li>
              <li><Link href="/ui-tooltip">Tooltips</Link></li>
              <li><Link href="/ui-progress">Progress</Link></li>
              <li><Link href="/ui-spinner">Spinners</Link></li>
              <li><Link href="/ui-accordion">Accordions</Link></li>
              <li><Link href="/ui-pagination">Pagination</Link></li>
            </ul>
          </li>

          {/* Icons */}
      <li className={openIndex === 1 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(1)}>
    <i data-feather="gift"></i>
    <span>Icons</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
            <ul className="sub-menu">
              <li><Link href="/icon-font-awesome">Font Awesome</Link></li>
              <li><Link href="/icon-feather">Feather Icons</Link></li>
              <li><Link href="/icon-mdi">Mdi Icons</Link></li>
              <li><Link href="/icon-flag">Flag Icons</Link></li>
              <li><Link href="/icon-simple-line">Simple Line Icons</Link></li>
              <li><Link href="/icon-themify">Themify Icons</Link></li>
              <li><Link href="/icon-weather">Weather Icons</Link></li>
            </ul>
          </li>

          {/* Components */}
          <li className={openIndex === 2 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(2)}>
    <i data-feather="command"></i>
    <span>Components</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
            <ul className="sub-menu">
              <li><Link href="/com-datepicker">Date Picker</Link></li>
              <li><Link href="/com-timepicker">Time Picker</Link></li>
              <li><Link href="/com-colorpicker">Color Picker</Link></li>
              <li><Link href="/com-bootselect">Bootstrap Select</Link></li>
              <li><Link href="/com-codeeditor">Code Editor</Link></li>
              <li><Link href="/com-wysiwyg">WYSIWYG Editor</Link></li>
            </ul>
          </li>

          {/* Forms */}
            <li className={openIndex === 3 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(3)}>
    <i data-feather="file-text"></i>
    <span>Forms</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
                <ul className="sub-menu">
                <li><Link href="/form-elements">Form Elements</Link></li>
                <li><Link href="/form-validation">Form Validation</Link></li>
                <li><Link href="/form-wizard">Form Wizard</Link></li>
                <li><Link href="/form-editor">Form Editor</Link></li>
                   <li><Link href="/form-wizard">Form Publisher</Link></li>
                <li><Link href="/form-editor">Form Formatter</Link></li>
                </ul>
                </li>

                {/* Tables */}
             <li className={openIndex === 4 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(4)}>
    <i data-feather="grid"></i>
    <span>Tables</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
                <ul className="sub-menu">
                <li><Link href="/table-static">Static</Link></li>
                <li><Link href="/table-datatable">Data Tables</Link></li>
                    <li><Link href="/table-responsive">Responsive </Link></li>
                    <li><Link href="/table-footable">Foo Tables </Link></li>
                    </ul>
                </li>
            {/* Charts */}
          <li className={openIndex === 5 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(5)}>
    <i data-feather="bar-chart-2"></i>
    <span>Charts</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
            <ul className="sub-menu">
              <li><Link href="/chart-apex">Apex Charts</Link></li>
              <li><Link href="/chart-chartjs">ChartJs</Link></li>
              <li><Link href="/chart-echarts">ECharts</Link></li>
              <li><Link href="/chart-morris">Morris</Link></li>
               <li><Link href="/chart-chartlist">Chartlist</Link></li>
              <li><Link href="/chart-sparkline">Sparkline Charts</Link></li>
            </ul>
         </li>
         {/* Maps */}
             <li className={openIndex === 6 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(6)}>
    <i data-feather="map"></i>
    <span>Maps</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
                <ul className="sub-menu">
                <li><Link href="/map-google">Google Maps</Link></li>
                <li><Link href="/map-vector">Vector Maps</Link></li>
                </ul>
            </li>

            <li className="menu-divider mg-y-20-force"></li>
      <li className="mg-20-force menu-extras">Extras</li>

      {/* App View */}
      <li className={openIndex === 7 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(7)}>
    <i data-feather="cpu"></i>
    <span>App View</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
        <ul className="sub-menu">
          <li><Link href="/app-chatroom">Chat Room</Link></li>
          <li><Link href="/app-calendar">Calendar</Link></li>
        </ul>
      </li>

      {/* Pages */}
       <li className={openIndex === 8 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(8)}>
    <i data-feather="codepen"></i>
    <span>Pages</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
        <ul className="sub-menu">
          <li><Link href="/page-invoice">Invoice</Link></li>
          <li><Link href="/page-error404">404 Page</Link></li>
          <li><Link href="/page-error500">500 Page</Link></li>
          <li><Link href="/page-profile">Profile</Link></li>
          <li><Link href="/page-singin">Login</Link></li>
          <li><Link href="/page-singup">Register</Link></li>
          <li><Link href="/page-unlock">Lockscreen</Link></li>
          <li><Link href="/page-password">Password Reset</Link></li>
          <li><Link href="/page-search">Search Result</Link></li>
          <li><Link href="/page-gallery">Gallery</Link></li>
          <li><Link href="/page-pricing">Pricing Tables</Link></li>
          <li><Link href="/page-treeview">Tree View</Link></li>
        </ul>
      </li>

      {/* Mail Template */}
      <li className={openIndex === 10 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(10)}>
    <i data-feather="printer"></i>
    <span>Mail Template</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
  
  </li>
  

      {/* Frontend */}
      <li className={openIndex === 9 ? "open" : ""}>
  <a href="#" onClick={() => handleToggle(9)}>
    <i data-feather="monitor"></i>
    <span>Frontend</span>
    <i className="accordion-icon fa fa-angle-left"></i>
  </a>
        <ul className="sub-menu">
          <li><Link href="/templates/ecommerce" target="_blank">Ecommerce</Link></li>
          <li><Link href="/templates/cryptocurrency" target="_blank">Cryptocurrency</Link></li>
          <li><Link href="/templates/helpdesk" target="_blank">Helpdesk</Link></li>
          <li><Link href="/templates/project" target="_blank">Project</Link></li>
          <li><Link href="/templates/server" target="_blank">Server</Link></li>
          <li><Link href="/templates/education" target="_blank">Education</Link></li>
          <li><Link href="/templates/event" target="_blank">Event</Link></li>
          <li><Link href="/templates/social" target="_blank">Social</Link></li>
        </ul>
      </li>

      <li className="menu-divider mg-y-20-force"></li>
      <li className="mg-20-force menu-others">Others</li>

      {/* Documentation */}
      <li>
        <Link href="/documentation/documentation">
          <i data-feather="life-buoy"></i>
          <span>Documentation</span>
        </Link>
      </li>

      {/* Changelog */}
      <li>
        <Link href="/documentation/changelog">
          <i data-feather="coffee"></i>
          <span>Changelog</span>
          <span className="badge badge-primary ft-right">1.7</span>
        </Link>
      </li>
            
          </ul>
        </div>
    </div>
    </>
  );
};

export default Sidebar;
