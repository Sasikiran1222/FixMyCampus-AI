const assignDepartmentByCategory = (category) => {

    const departments = {
        Electrical: "Electrical",
        Internet: "IT Support",
        Plumbing: "Plumbing",
        Housekeeping: "Housekeeping",
        Maintenance: "Maintenance",
        Hostel: "Hostel Management",
        Other: "Unassigned"
    };

    return departments[category] || "Unassigned";
};

module.exports = assignDepartmentByCategory;