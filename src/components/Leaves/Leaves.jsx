import React, { useState } from "react";
import { Navbar } from "../Navbar/Navbar";
import "./Leaves.css";
import BellIcon from "../../assets/NavbarIcons/Frame1.png";
import MailIcon from "../../assets/NavbarIcons/Frame2.png";
import ProfileIcon from "../../assets/NavbarIcons/frame3.png";
import axios from "axios";
const Leaves = () => {
  const [positionFilter, setPositionFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [leaves, setLeaves] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
 const [form, setForm] = useState({
  employeeName: "",
  designation: "",
  leaveDate: "",
  documents: null,
  reason: "",
});
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
const handleStatusChange = async (id, newStatus) => {
  // Update locally
  setLeaves((prev) =>
    prev.map((leave) =>
      leave.id === id ? { ...leave, status: newStatus } : leave
    )
  );

  // Send update to backend
  try {
    await axios.put(`http://localhost:3000/api/candidates/leaves/${id}`, {
      status: newStatus,
    });
  } catch (error) {
    console.error("Failed to update status", error);
  }
};

  const handleInputChange = (e) => {
  const { name, value, files } = e.target;
  setForm((prev) => ({
    ...prev,
    [name]: files ? files[0] : value,
  }));
};


 const fetchLeaves = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/candidates/getall"
      );
      setLeaves(
        Array.isArray(res.data) ? res.data : res.data.candidates || []
      );
    } catch {
      setLeaves([]);
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("employeeName", form.employeeName);
  formData.append("designation", form.designation);
  formData.append("leaveDate", form.leaveDate);
  if (form.documents) {
    formData.append("documents", form.documents);
  }
  formData.append("reason", form.reason);

  try {
    await axios.post(
      "http://localhost:3000/api/candidates/leaves",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    await fetchLeaves(); // make sure fetchLeaves is defined
    setShowModal(false);
    setForm({
      employeeName: "",
      designation: "",
      leaveDate: "",
      documents: null,
      reason: "",
    });
  } catch (error) {
    console.error(error);
    alert("Failed to submit leave request. Please try again.");
  }
};

  

  return (
    <div className="employeesPage">
      <Navbar />
      <div className="employeesContent">
        {/* Header */}
        <div className="employeesHeader">
          <div className="employeesHeaderTop">
            <h2>Employees</h2>
            <div className="candidateIconFrame">
              <span>
                <img src={BellIcon} alt="Notifications" className="candidateIcon" />
                <span className="candidateIconBadge"></span>
              </span>
              <span>
                <img src={MailIcon} alt="Mail" className="candidateIcon" />
                <span className="candidateIconBadge"></span>
              </span>
              <div className="profileDropdownWrapper">
                <div className="candidateIconWrapper">
                  <img
                    src={ProfileIcon}
                    alt="Profile"
                    className="candidateIcon"
                    onClick={toggleDropdown}
                  />
                  <span className="candidateIconBadge"></span>
                </div>
              </div>
              {isDropdownOpen && (
                <div className="dropdownMenu">
                  <div className="dropdownItem">Edit Profile</div>
                  <div className="dropdownItem">Change Password</div>
                  <div className="dropdownItem">Manage Notification</div>
                </div>
              )}
            </div>
          </div>
          <div className="employeesHeaderBottom">
            <select
              className="employeesDropdown"
              value={positionFilter}
              onChange={(e) => setPositionFilter(e.target.value)}
            >
              <option value="">Position</option>
              <option value="Designer">Designer</option>
              <option value="Developer">Developer</option>
              <option value="Human Resource">Human Resource</option>
            </select>
            <div>

            <input
              type="text"
              className="employeesSearch"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              />
                 <button
                className="candidateAddBtn"
                onClick={() => setShowModal(true)}
              >
                Add Candidate
              </button>
              </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="leavesMain">
          {/* Applied Leaves Section */}
          <div className="appliedLeavesCard">
            <div className="appliedLeavesHeader">Applied Leaves</div>
            <table className="appliedLeavesTable">
              <thead>
                <tr>
                 
                  <th>Name</th>
                  <th>Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Docs</th>
                </tr>
              </thead>
              <tbody>
                {appliedLeaves.map((leave) => (
                  <tr key={leave.id}>
                   
                    <td>
                      <div className="leaveName">{leave.name}</div>
                      <div className="leaveRole">{leave.role}</div>
                    </td>
                    <td>{leave.date}</td>
                    <td>{leave.reason}</td>
                    <td>
                      <select
                        className={`statusSelect status${leave.status}`}
                        value={leave.status}
                      >
                        <option>Pending</option>
                        <option>Approved</option>
                        <option>Rejected</option>
                      </select>
                    </td>
                    <td>
                      <button className="docBtn">📄</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Leave Calendar Section */}
          <div className="leaveCalendarCard">
            <div className="leaveCalendarHeader">Leave Calendar</div>
            <div className="calendarBox">
              {/* Placeholder for actual calendar */}
              <div className="calendarGrid">
                <p>📅 Calendar Component Here</p>
              </div>
            </div>
            <div className="approvedLeaves">
              <h4>Approved Leaves</h4>
              {appliedLeaves
                .filter((l) => l.status === "Approved")
                .map((leave) => (
                  <div key={leave.id} className="approvedLeaveItem">
                    <img
                      src={leave.profilePic}
                      alt={leave.name}
                      className="leaveProfilePicSmall"
                    />
                    <div>
                      <div className="leaveName">{leave.name}</div>
                      <div className="leaveRole">{leave.role}</div>
                    </div>
                    <div className="leaveDate">{leave.date}</div>
                  </div>
                ))}
            </div>
          </div>
        </div>
         {showModal && (
  <div className="leaveModalOverlay">
    <form className="leaveModalForm" onSubmit={handleSubmit}>
      <div className="leaveModalHeader">
        Add New Leave
        <span
          className="leaveModalClose"
          onClick={() => setShowModal(false)}
        >
          &times;
        </span>
      </div>

      <div className="leaveModalBody">
        <div className="leaveModalRow">
          {/* Employee Name */}
          <div className="leaveModalCol">
            <select
              name="employeeName"
              required
              value={form.employeeName}
             onChange={handleInputChange} 
              className="leaveModalInput"
            >
              <option value="">Select Employee *</option>
              {leaves.map((emp) => (
                <option key={emp._id} value={emp.fullName}>
                  {emp.fullName}
                </option>
              ))}
            </select>
          </div>

          {/* Designation */}
          <div className="leaveModalCol">
            <input
              name="designation"
              type="text"
              required
              value={form.designation}
              onChange={handleInputChange}
              placeholder="Designation *"
              className="leaveModalInput"
            />
          </div>
        </div>

        <div className="leaveModalRow">
          {/* Leave Date */}
          <div className="leaveModalCol">
            <input
              name="leaveDate"
              type="date"
              required
              value={form.leaveDate}
              onChange={handleInputChange}
              className="leaveModalInput"
            />
          </div>

          {/* Documents Upload */}
          <div className="leaveModalCol">
            <div className="leaveModalFileWrap">
              <input
                name="documents"
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.png"
                onChange={handleInputChange}
                className="leaveModalInput"
              />
              <span className="leaveModalFileIcon">&#8682;</span>
            </div>
          </div>
        </div>

        {/* Reason */}
        <div className="leaveModalRow">
          <div className="leaveModalCol" style={{ flex: 1 }}>
            <textarea
              name="reason"
              required
              value={form.reason}
              onChange={handleInputChange}
              placeholder="Reason *"
              className="leaveModalInput"
              rows="3"
            />
          </div>
        </div>

        <button
          type="submit"
          className="leaveModalSaveBtn"
        >
          Save
        </button>
      </div>
    </form>
  </div>
)}

      </div>
    </div>
  );
};

export default Leaves;
