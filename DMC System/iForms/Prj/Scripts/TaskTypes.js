jQuery(window).ready(
    function () {
        InitTaskTypes();
    }
);

// #region Start TaskTypes_Qry 4 References
function TaskTypes_Qry() {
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

    argument.push('');//iQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();

    argument.push(Keyword);//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Qry"; //Start Page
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
                ShowTaskTypes(response.d);
                ShowTaskTypesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTaskTypes", "before");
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

    argument.push('');//iQID

    jQuery('#inputTop').val('100');
    argument.push('');//Top

    argument.push('');//Where
    jQuery('#inputSearch').val('');

    argument.push('');//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Qry";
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
                ShowTaskTypes(response.d);
                ShowTaskTypesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTaskTypes", "before");
            }
        });


}
// #endregion

// #region ShowTaskTypes(result) 2 References
function ShowTaskTypes(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTaskTypes').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        var Priority = row["Priority"];
        var DatePart = row["DatePart"];
        var PlannedTime = row["PlannedTime"];
        var IsRecurring = row["IsRecurring"];
        var Recurring = row["Recurring"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + 'Name-Field">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PriorityField">' + Priority + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DatePartField">' + DatePart + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PlannedTimeField">' + PlannedTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsRecurringField">' + IsRecurring + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-RecurringField">' + Recurring + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="TaskTypes_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="TaskTypes_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTaskTypes').append(rowdetails);

}
// #endregion

// #region ShowTaskTypesResults(result) 2 References
function ShowTaskTypesResults(result) {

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
        saveTaskTypes();
    }
    else {
        TaskTypes_update();
    }
}
// #endregion

// #region TaskTypes_View(event, iQID) 0 Refereces
function TaskTypes_View(event, iQID) {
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

    argument.push(iQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Qry";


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
                    ViewTaskTypes(response.d);
                }
                if (event === 'DeleteCick') {

                    TaskTypes_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTaskTypes", "before");
            }
        });


}
// #endregion

// #region ViewTaskTypes(result) 1 Refrences
function ViewTaskTypes(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let Priority = row["Priority"];
    let DatePart = row["DatePart"];
    let PlannedTime = row["PlannedTime"];
    let IsRecurring = row["IsRecurring"];
    let Recurring = row["Recurring"];


    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    jQuery('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputDescription').val(Description);
    jQuery('#inputPriority').val(Priority);
    jQuery('#inputDatePart').val(DatePart);
    jQuery('#inputPlannedTime').val(PlannedTime);
    jQuery('#inputIsRecurring').val(IsRecurring);
    jQuery('#inputRecurring').val(Recurring);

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

// #region insert TaskTypes_Sp_Ins 1 Refrences
function saveTaskTypes() {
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

    argument.push(''); //iQID

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Priority = jQuery('#inputPriority').val();
    argument.push(Priority); //Priority

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let IsRecurring = '';
    if ($("#inputIsRecurring").is(':checked'))
        IsRecurring = true;
    else
        IsRecurring = false;
    argument.push(IsRecurring); //IsRecurring

    let Recurring = jQuery('#inputRecurring').val();
    argument.push(Recurring); //Recurring


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Ins";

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
                ShowNewTaskTypes(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTaskTypes", "before");
            }
        }
    );
}
// #endregion

// #region View after Insert ShowNewTaskTypes(result) 1 Refrences From Insert
function ShowNewTaskTypes(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTaskTypes", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        var Priority = row["Priority"];
        var DatePart = row["DatePart"];
        var PlannedTime = row["PlannedTime"];
        var IsRecurring = row["IsRecurring"];
        var Recurring = row["Recurring"];


        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + 'Name-Field">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-PriorityField">' + Priority + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DatePartField">' + DatePart + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-PlannedTimeField">' + PlannedTime + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-IsRecurringField">' + IsRecurring + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-RecurringField">' + Recurring + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyTaskTypes').prepend(newrowdetails);

}
// #endregion

// #region update TaskTypes_update() 1 Refrences
function TaskTypes_update() {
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

    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Priority = jQuery('#inputPriority').val();
    argument.push(Priority); //Priority

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let IsRecurring = '';
    if ($("#inputIsRecurring").is(':checked'))
        IsRecurring = true;
    else
        IsRecurring = false;
    argument.push(IsRecurring); //IsRecurring

    let Recurring = jQuery('#inputRecurring').val();
    argument.push(Recurring); //Recurring


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Upd";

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
                TaskTypes_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTaskTypes", "before");
            }
        }
    );

}
// #endregion

// #region TaskTypes_delete(iQID) 1 References
function TaskTypes_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
// #endregion

// #region TaskTypes_Delete_Confirm() 1 Refrences
function TaskTypes_Delete_Confirm() {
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

    var srv = "/iServices/Core/Prj/TaskTypes.asmx/TaskTypes_Sp_Del";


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
                TaskTypes_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

// #endregion

// #region Clear (inputhiddeniQID) 1 Refrences From NewTaskTypes()
function cleardata() {
    $('#inputhiddeniQID').val('');
    $('#inputhiddenProjectQID').val('');


    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#inputPriority').val('');
    jQuery('#inputDatePart').val('');
    jQuery('#inputPlannedTime').val('');
    jQuery('#inputIsRecurring').val('');
    jQuery('#inputRecurring').val('');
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

// #region init InitTaskTypes() 1 Reference
function InitTaskTypes() {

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
                TaskTypes_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
// #endregion

// #region NewTaskTypes() Get Contants
function NewTaskTypes() {
    $('#FormLbl').text('Insert & Update');
    cleardata();

}
// #endregion
