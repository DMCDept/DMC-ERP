jQuery(window).ready(
    function () {
        InitProjectStages();
    }
);

// #region Start ProjectStages_Qry 4 References
function ProjectStages_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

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

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();

    argument.push(Keyword);//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Qry"; //Start Page
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: "true",
            cache: "false",
            success: function (response) {
                ShowProjectStages(response.d);
                ShowProjectStagesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjectStages", "before");
            }
        });


}
// #endregion

// #region Clear_Qry 4 References in Html
function clear_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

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

    jQuery('#inputTop').val('100');
    argument.push('');//Top

    argument.push('');//Where
    jQuery('#inputSearch').val('');

    argument.push('');//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Qry";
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
                ShowProjectStages(response.d);
                ShowProjectStagesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjectStages", "before");
            }
        });


}
// #endregion

// #region ShowProjectStages(result) 2 References
function ShowProjectStages(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProjectStages').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ProjectQID = row["ProjectQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        var Sort = row["Sort"];
        

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + ProjectQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProjectQID + '-iUIDField">' + ProjectQID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + 'Name-Field">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SortField">' + Sort + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="ProjectStages_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="ProjectStages_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProjectStages').append(rowdetails);

}
// #endregion

// #region ShowProjectStagesResults(result) 2 References
function ShowProjectStagesResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
// #endregion

// #region Save insert or update (inputhiddeniQID) 2 Refereces
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveProjectStages();
    }
    else {
        ProjectStages_update();
    }
}
// #endregion

// #region ProjectStages_View(event, iQID) 0 Refereces
function ProjectStages_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push('');//ProjectQID
    argument.push(iQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Qry";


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
                if (event === 'ViewCick') {
                    ViewProjectStages(response.d);
                }
                if (event === 'DeleteCick') {

                    ProjectStages_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjectStages", "before");
            }
        });


}
// #endregion

// #region ViewProjectStages(result) 1 Refrences
function ViewProjectStages(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProjectQID = row["ProjectQID"];
    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let Sort = row["Sort"];

    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];

    if (iQID !== '') {
        jQuery('#optgroupProjectQIDoption').html('');
        jQuery('#optgroupProjectQIDoption').append('<option value="' + ProjectQID + '">' + ProjectQID + '</option>');
        $('#selectProjectQID').val(iQID);//Edited
    }

    jQuery('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputDescription').val(Description);
    jQuery('#inputSort').val(Sort);

    jQuery('#labeliQID').text(iQID);
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}
// #endregion

// #region insert ProjectStages_Sp_Ins 1 Refrences
function saveProjectStages() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(); //ProjectQID

    argument.push(''); //iQID

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Sort = jQuery('#inputSort').val();
    argument.push(Sort); //Sort

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Ins";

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
                ShowNewProjectStages(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjectStages", "before");
            }
        }
    );
}
// #endregion

// #region View after Insert ShowNewProjectStages(result) 1 Refrences From Insert
function ShowNewProjectStages(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProjectStages", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ProjectQID = row["ProjectQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        var Sort = row["Sort"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProjectQID + '-ProjectQIDField">' + ProjectQID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + 'Name-Field">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-SortField">' + Sort + '</td>';
        rowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyProjectStages').prepend(newrowdetails);

}
// #endregion

// #region update ProjectStages_update() 1 Refrences
function ProjectStages_update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ProjectQID = jQuery('#inputhiddenProjectQID').val();
    let iQID = jQuery('#inputhiddeniQID').val();

    var argument = [];

    argument.push(ProjectQID); //ProjectQID 0

    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Sort = jQuery('#inputSort').val();
    argument.push(Sort); //Sort


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Upd";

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
                ProjectStages_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjectStages", "before");
            }
        }
    );

}
// #endregion

// #region ProjectStages_delete(iQID) 1 References
function ProjectStages_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
// #endregion

// #region ProjectStages_Delete_Confirm() 1 Refrences
function ProjectStages_Delete_Confirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddeniQID').val();

    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/ProjectStages.asmx/ProjectStages_Sp_Del";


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
                ProjectStages_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

// #endregion

// #region Clear (inputhiddeniQID) 1 Refrences From NewProjectStages()
function cleardata() {
    $('#inputhiddeniQID').val('');
    $('#inputhiddenProjectQID').val('');
    

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#inputSort').val('');

    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}
// #endregion

// #region init InitProjectStages() 1 Reference
function InitProjectStages() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ProjectStages_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
// #endregion

// #region NewProjectStages() Get Contants
function NewProjectStages() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    selectProjectsCommands();

}
// #endregion

// #region selectOwnerCommands(action) Projects_Sp_Qry 2 Reference
function selectProjectsCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadOwnerQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadOwnerQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//ContactQID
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
            //cache: "false",
            success: function (response) {
                initProjectsCommands(response.d);
                $("#loadOwnerQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectProjectQID", "after");
            }
        });


}
// #endregion

// #region initProjectsCommands(result) ProjectQID 1 Reference 
function initProjectsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupProjectQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectProjectQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupProjectQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupProjectQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ProjectQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ProjectQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupProjectQIDoption').append(ProjectQIDoption);
    $("#selectProjectQID").val('');
}
// #endregion
