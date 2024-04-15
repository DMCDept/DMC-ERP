jQuery(window).ready(
    function () {
        InitWeekPlans();
    }
);

//View Main table
function WeekPlans_View(event, iQID) {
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
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Week_Plans.asmx/iHrT_Week_Plans_Sp_Qry";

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
                    ViewWeekPlans(response.d);
                }
                if (event === 'DeleteCick')
                    deleteWeekplan(iQID)
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans", "before");
            }
        });


}
function ViewWeekPlans(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWeek_Plans", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let inputStartDateTime = row["Start"];
    let inputEndDateTime = row["End"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    $('#inputhiddeniQID').val(iQID);
    $('#empWeekPlan').removeClass("d-none");
    $('#WeekPlanshift').removeClass("d-none");
    
    $('#FormName').text(" into " + Name);
    //basictab    
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaDescription').val(Description);
    jQuery('#inputiUID').val(iUID);

    jQuery('#inputStartDateTime').val(inputStartDateTime);
    jQuery('#inputEndDateTime').val(inputEndDateTime);
    //trackingtab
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
function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWeek_Plans", "after");
        return;
    }

    let inputlang = '';



    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

//QRY Main table
function Week_plans_Qry() {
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
    argument.push('');//TypeQID
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Week_Plans.asmx/iHrT_Week_Plans_Sp_Qry";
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
                ShowWeekPlans(response.d);
                ShowWeekPlansResults(response.d);
                ShowLanguage(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans", "before");
            }
        });


}
function ShowWeekPlans(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyWeek_Plans').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWeek_Plans", "before");
        return;
    }


    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="WeekPlans_View(' + "'ViewCick'" + ', this.name); week_plan_shift(this.name); Emp_Week_plan_Qry(this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="WeekPlans_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyWeek_Plans').append(rowdetails);

}
function ShowWeekPlansResults(result) {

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
        AlertDissmissalText(msg, cls, "#divWeek_Plans", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//save Main table
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveWeekplan();
    }
    else {
        updateData();
    }
}
function saveWeekplan() {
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

    var standardDiv = jQuery('#DataTabStandard');

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description

    let InEnd = jQuery('#inputStartDateTime').val();
    argument.push(InEnd); //StartDate

    let OutStart = jQuery('#inputEndDateTime').val();
    argument.push(OutStart); //end date


  //  let TypeQID = jQuery('#inputType').val();
    argument.push(''); //TypeQID 


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Week_Plans.asmx/iHrT_Week_Plans_Sp_Ins";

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
                ShowNewWeekPlans(response.d);
                AlertDissmissalText('Week Plan  Saved Successfully!', "Success", "#divWeek_Plans", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans", "before");
            }
        }
    );
}
function ShowNewWeekPlans(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWeek_Plans", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="WeekPlans_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="WeekPlans_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
       //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyWeek_Plans').prepend(newrowdetails);

}

//update Main table
function updateData() {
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

    let iQID = jQuery('#inputhiddeniQID').val();

    argument.push(iQID); //iQID
    argument.push(iQID); //iQIDold


    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#textareaDescription').val();
    argument.push(Description); //Description

    let InEnd = jQuery('#inputStartDateTime').val();
    argument.push(InEnd); //StartDate

    let OutStart = jQuery('#inputEndDateTime').val();
    argument.push(OutStart); //end date


    //  let TypeQID = jQuery('#inputType').val();
    argument.push(''); //TypeQID 
 

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HrE/HR/Att/Week_Plans.asmx/iHrT_Week_Plans_Sp_Upd";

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
                UpdateWeekplanRow(argument);
                AlertDissmissalText('Week Plan Updated Successfully!', "Success", "#divWeek_Plans", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans", "before");
            }
        }
    );
}
function UpdateWeekplanRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddeniQID').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];



    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);

}

//delete Main table
function deleteWeekplan(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Week_Plans_Delete() {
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

    var srv = "/iServices/Core/HrE/HR/Att/Week_Plans.asmx/HR_Att_week_plans_del";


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
                Week_plans_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWeek_Plans", "before");
            }
        });
}

//clear Main table
function cleardata() {
    jQuery('#inputhiddeniQID').val('');
    jQuery('#inputiUID').val('');
    //jQuery('#inputiUID').val('');
    jQuery('#inputStartDateTime').val('');
    jQuery('#inputEndDateTime').val('');

    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaDescription').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }
   
    jQuery('#labeliQID').text('');
    jQuery('#labelTypeQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');


    $('#empWeekPlan').addClass("d-none");
    $('#WeekPlanshift').addClass("d-none");
}

//intiation
function InitWeekPlans() {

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
                jQuery('#inputhiddenCredential').val(response.d);
                Week_plans_Qry();
                Shift_Qry();
                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}