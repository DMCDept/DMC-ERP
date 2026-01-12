function selectProjectCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadProjectQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            cache: "false",
            success: function (response) {
                initProjectCommands(response.d);
                $("#loadProjectQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectProjectQID", "after");
            }
        });
}
// #endregion

// #region initProjectsCommands(result) ProjectQID 1 Reference 
function initProjectCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectProjectQID", "after");
        return;
    }

    jQuery('#optgroupProjectQIDoption').remove();

    if (rows.iData.length === 0) {
        jQuery('#optgroupProjectQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }

    let ProjectQIDoption = '<optgroup id="optgroupProjectQIDoption" label="Project List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ProjectQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    ProjectQIDoption += '</optgroup>';
    jQuery('#selectProjectQID').append(ProjectQIDoption);
}
// #endregion

// #region selectTeamCommands(action) Teams_Sp_Qry 2 Reference
function selectTeamCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadTeamQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//TeamQID
    argument.push('');//ManagerQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Teams.asmx/Teams_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initTeamCommands(response.d);
                $("#loadTeamQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTeamQID", "after");
            }
        });


}
// #endregion

// #region initTeamCommands(result) TeamQID 1 Reference 
function initTeamCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectTeamQID", "after");
        return;
    }

    jQuery('#optgroupTeamQIDoption').remove();

    if (rows.iData.length === 0) {
        jQuery('#optgroupTeamQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }

    let TeamQIDoption = '<optgroup id="optgroupTeamQIDoption" label="Teams List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        TeamQIDoption += '<option value="' + iQID + '">' + `${iUID} - ${Name}` + '</option>\n';
    }
    TeamQIDoption += '</optgroup>';
    jQuery('#selectTeamQID').append(TeamQIDoption);
}
// #endregion

// #region selectManagerCommands(action) takeholders_Sp_Qry 2 Reference
function selectManagerCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadManagerQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initManagerCommands(response.d);
                $("#loadManagerQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#inputhiddenManagerQID", "after");
            }
        });


}
// #endregion

// #region initManagerCommands(result) ManagerQID 1 Reference 
function initManagerCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectManagerQID", "after");
        return;
    }
    jQuery('#optgroupManagerQIDoption').remove();

    // #region ManagerQID
    if (rows.iData.length === 0) {
        jQuery('#optgroupManagerQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }

    let ManagerQID = '<optgroup id="optgroupManagerQIDoption" label="Manager List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID = row["ContactQID"]
        let ContactQID_Name = row["ContactQID_Name"];

        ManagerQID += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    ManagerQID += '</optgroup>';
    
    jQuery('#selectManagerQID').append(ManagerQID);
    jQuery('#selectManagerQID').val('');
}
// #endregion

// #region selectInChargeCommands(action) takeholders_Sp_Qry 2 Reference
function selectInChargeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadInChargeQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initInChargeCommands(response.d);
                $("#loadInChargeQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#inputhiddenInChargeQID", "after");
            }
        });


}
// #endregion

// #region initInChargeCommands(result) InChargeQID 1 Reference 
function initInChargeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectInChargeQID", "after");
        return;
    }
    jQuery('#optgroupInChargeQIDoption').remove();

    // #region InChargeQID
    if (rows.iData.length === 0) {
        jQuery('#optgroupInChargeQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }

    let InChargeQID = '<optgroup id="optgroupInChargeQIDoption" label="In-Charge List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID = row["ContactQID"]
        let ContactQID_Name = row["ContactQID_Name"];

        InChargeQID += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }

    InChargeQID += '</optgroup>';

    jQuery('#selectInChargeQID').append(InChargeQID);
    jQuery('#selectInChargeQID').val('');
}
// #endregion

// #region selectProjectStagesCommands(action) Teams_Sp_Qry 2 Reference
function selectProjectStagesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadStagesQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//ProjectQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initProjectStagesCommands(response.d);
                $("#loadStagesQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectStagesQID", "after");
            }
        });


}
// #endregion

// #region initProjectStagesCommands(result) StagesQID 1 Reference 
function initProjectStagesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectStagesQID", "after");
        return;
    }

    // #region StagesQID
    if (rows.iData.length === 0) {
        jQuery('#optgroupStagesQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }
    jQuery('#optgroupStagesQIDoption').remove();

    let StagesQIDoption = '<optgroup id="optgroupowneroptions" label="Stages List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        StagesQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    StagesQIDoption += '</optgroup>';
    jQuery('#optgroupStagesQIDoption').append(StagesQIDoption);

    // #endregion

}

// #endregion

// #region selectTaskTypeCommands(action) Teams_Sp_Qry 2 Reference
function selectTaskTypeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadTypeQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initTaskTypeCommands(response.d);
                $("#loadTypeQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTypeQID", "after");
            }
        });


}
// #endregion

// #region initTaskTypeCommands(result) TypeQID 1 Reference 
function initTaskTypeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectTypeQID", "after");
        return;
    }

    // #region TypeQID
    if (rows.iData.length === 0) {
        jQuery('#optgroupTypeQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }
    jQuery('#optgroupTypeQIDoption').remove();
    //let selected = '';
    let TypeQIDoption = '<option value="">Select Type</option>';
    TypeQIDoption += '<optgroup id="optgroupTypeQIDoption" label="Types List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        //if (z === 0) {
        //    selected = iQID;
        //}
        TypeQIDoption += '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>\n';
    }
    TypeQIDoption += '</optgroup>';
    jQuery('#selectTypeQID').html(TypeQIDoption);
   // jQuery('#selectTypeQID').val(selected);
    $("#selectTypeQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    // #endregion
}

// #endregion

function selectEmployeeCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadEmployeeQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initEmployeeCommands(response.d);
                $("#loadEmployeeQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectEmployeeQID", "after");
            }
        });


}

function initEmployeeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupEmployeeQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectEmployeeQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupEmployeeQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupEmployeeQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let EmployeeQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        let iUID = row["iUID"];
        EmployeeQIDoption += '<option value="' + iQID + '">' + iUID + '-' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupEmployeeQIDoption').append(EmployeeQIDoption);
    $("#selectEmployeeQID").val('');
}


function selectSourceEmployeeCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadSourceEmployeeQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Employees.asmx/iHrE_Employees_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initSourceEmployeeCommands(response.d);
                $("#loadSourceEmployeeQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectSourceEmployeeQID", "after");
            }
        });


}

function initSourceEmployeeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupSourceEmployeeQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectSourceEmployeeQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupSourceEmployeeQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupSourceEmployeeQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let EmployeeSectionQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        let iUID = row["iUID"];
        EmployeeSectionQIDoption += '<option value="' + iQID + '">' + iUID + '-' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupSourceEmployeeQIDoption').append(EmployeeSectionQIDoption);
    $("#selectSourceEmployeeQID").val('');
}







function selectSourceLocationCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadSourceLocationQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initSourceLocationCommands(response.d);
                $("#loadSourceLocationQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectSourceLocationQID", "after");
            }
        });


}

function initSourceLocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupSourceLocationQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectSourceLocationQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupSourceLocationQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupSourceLocationQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let SourceLocationQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        SourceLocationQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupSourceLocationQIDoption').append(SourceLocationQIDoption);
    $("#selectSourceLocationQID").val('');
}


function selectLocationCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadLocationQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/Locations.asmx/iHrE_Locations_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initLocationCommands(response.d);
                $("#loadLocationQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectLocationQID", "after");
            }
        });


}

function initLocationCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupLocationQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectLocationQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupLocationQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupLocationQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let LocationQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        LocationQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupLocationQIDoption').append(LocationQIDoption);
    $("#selectLocationQID").val('');
}


function selectSourceContactCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadSourceContactQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry_SelectCommend";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initSourceContactCommands(response.d);
                $("#loadSourceContactQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectSourceContactQID", "after");
            }
        });


}

function initSourceContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupSourceContactQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectSourceContactQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupSourceContactQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupSourceContactQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let SourceContactQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        SourceContactQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupSourceContactQIDoption').append(SourceContactQIDoption);
    $("#selectSourceContactQID").val('');
}


function selectContactCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadContactQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initContactCommands(response.d);
                $("#loadContactQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectContactQID", "after");
            }
        });


}

function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupContactQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectContactQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupContactQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupContactQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ContactQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ContactQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupContactQIDoption').append(ContactQIDoption);
    $("#selectContactQID").val('');
}


function selectFollowerCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadFollowerQID").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";
    //
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initFollowerCommands(response.d);
                $("#loadFollowerQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectFollowerQID", "after");
            }
        });


}
// #endregion

// #region initManagerCommands(result) ManagerQID 1 Reference 
function initFollowerCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectFollowerQID", "after");
        return;
    }
    jQuery('#optgroupFollowerQIDoption').remove();

    // #region ManagerQID
    if (rows.iData.length === 0) {
        jQuery('#optgroupFollowerQIDoption').append('<option value="">No Data To Provide</option>');
        return;
    }

    let FollowerQID = '<optgroup id="optgroupFollowerQIDoption" label="Manager List">\n';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID = row["ContactQID"]
        let ContactQID_Name = row["ContactQID_Name"];

        FollowerQID += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    FollowerQID += '</optgroup>';

    jQuery('#selectFollowerQID').append(FollowerQID);
    jQuery('#selectFollowerQID').val('');
    //$("#selectFollowerQID").select2().on('select2:select', function (evt) {
    //    $(this).attr("title", $(this).val());
    //});
}
