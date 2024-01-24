jQuery(window).ready(
    function () {
        InitMember();
    }
);

//Qry
function Member_Qry() {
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
    argument.push('');//TeamQID
    argument.push('');//MemberQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TeamMembers.asmx/TeamMembers_Sp_Qry"; //Start Page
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
                ShowMember(response.d);
                ShowMemberResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divMember", "before");
            }
        });


}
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
    argument.push('');//TeamQID
    argument.push('')//MemberQID

    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TeamMembers.asmx/TeamMembers_Sp_Qry";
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
                ShowMember(response.d);
                ShowMemberResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divMember", "before");
            }
        });


}

function ShowMember(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyMember').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var TeamQID = row["TeamQID"];
        var TeamQID_Name = row["TeamQID_Name"];
        var MemberQID = row["MemberQID"];
        var MemberQID_Name = row["MemberQID_Name"];
        var Title = row["Title"];
        var FromDate = row["FromDate"];
        var ToDate = row["ToDate"];
        var Rule = row["Rule"];
        var IsStoped = row["IsStoped"];
        var Note = row["Note"];

        rowdetails += '<tr class="align-content-center" id="' + TeamQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + MemberQID + '-tr">';

        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-TeamQIDField">' + TeamQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + MemberQID + '-MemberQIDField">' + MemberQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-TitleField">' + Title + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-FromDateField">' + FromDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-ToDateField">' + ToDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-RuleField">' + Rule + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-IsStopedField">' + IsStoped + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-NoteField">' + Note + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + TeamQID + '" onclick="Member_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + TeamQID + "," + MemberQID + '" onclick="Member_delete(this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyMember').append(rowdetails);

}
function ShowMemberResults(result) {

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

//isert or update 
function saveOrUpdate() {
    if (jQuery('#inputhiddenMemberQID').val() == null || jQuery('#inputhiddenMemberQID').val() == '') {
        saveMember();
    }
    else {
        Member_update();
    }

}

//view //Problem i Think Here
function Member_View(argu) {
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
    let TeamQID;
    let MemberQID;


    argu = argu.split(",");
    TeamQID = argu[0];
    MemberQID = argu[1];

    argument.push('');//TeamQID
    argument.push('');//MemberQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TeamMembers.asmx/TeamMembers_Sp_Qry";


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
                    ViewMember(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divMember", "before");
            }
        });


}
function ViewMember(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let TeamQID = row["TeamQID"];
    let TeamQID_Name = row["TeamQID_Name"];

    let MemberQID = row["MemberQID"];
    let MemberQID_Name = row["MemberQID_Name"];
    let Title = row["Title"];
    let FromDate = row["FromDate"];
    let ToDate = row["ToDate"];
    let Rule = row["Rule"];
    let IsStoped = row["IsStoped"];
    let Note = row["Note"];

    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    if (TeamQID !== '') {
        jQuery('#optgroupTeamQIDoption').html('');
        jQuery('#optgroupTeamQIDoption').append('<option value="' + TeamQID + '">' + TeamQID_Name + '</option>');
        jQuery('#selectTeamQID').val(TeamQID);
    }
    if (MemberQID !== '') {
        jQuery('#optgroupMemberQIDoption').html('');
        jQuery('#optgroupMemberQIDoption').append('<option value="' + MemberQID + '">' + MemberQID_Name + '</option>');
        jQuery('#selectMemberQID').val(MemberQID);
    }


    //basictab    
    jQuery('#inputTitle').val(Title);

    jQuery('#inputFromDate').text(FromDate);
    jQuery('#inputToDate').html(ToDate);
    jQuery('#inputRule').val(Rule);
    jQuery('#inputIsStoped').val(IsStoped);

    jQuery('#inputNote').val(Note);


    jQuery('#labeliQID').text(TeamQID);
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

//insert
function saveMember() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    let TeamQID = jQuery('#selectTeamQID').val();
    let MemberQID = jQuery('#selectMemberQID').val();

    var argument = [];


    argument.push(TeamQID); //TeamQID
    argument.push(MemberQID); //MemberQID

    let Title = jQuery('#inputTitle').val();
    argument.push(Title); //Title

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate); //FromDate

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate); //ToDate

    let Rule = jQuery('#inputRule').val();
    argument.push(Rule); //Rule

    let IsStoped = '';
    if ($("#inputIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);

    let Note = jQuery('#inputNote').val();
    argument.push(Note); //Note


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TeamMembers.asmx/TeamMembers_Sp_Ins";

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
                ShowNewMember(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divMember", "before");
            }
        }
    );
}
function ShowNewMember(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divMember", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];

        var TeamQID = row["TeamQID"];
        var TeamQID_Name = row["TeamQID_Name"];

        var MemberQID = row["MemberQID"];
        var MemberQID_Name = row["MemberQID_Name"];

        var Title = row["Title"];
        var FromDate = row["FromDate"];
        var ToDate = row["ToDate"];
        var Rule = row["Rule"];
        var IsStoped = row["IsStoped"];
        var Note = row["Note"]

        newrowdetails += '<tr class="align-content-center" id="' + TeamQID + '-tr">';
        newrowdetails += '<tr class="align-content-center" id="' + MemberQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-iUIDField">' + TeamQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + MemberQID + '-ContactQID_NameField">' + MemberQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-iUIDField">' + Title + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-NameField">' + FromDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-DescriptionField">' + ToDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-DescriptionField">' + Rule + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-DescriptionField">' + IsStoped + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-DescriptionField">' + Note + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + TeamQID + "," + MemberQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + TeamQID + "," + MemberQID + '" onclick="Member_delete(this.name)" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyMember').prepend(newrowdetails);

}

//update
function Member_update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let TeamQID = jQuery('#inputhiddenTeamQID').val();
    let MemberQID = jQuery('#inputhiddenMemberQID').val();

    var argument = [];

    argument.push(TeamQID); //TeamQID 0

    argument.push(MemberQID); //TeamQID 1


    let Title = jQuery('#inputTitle').val();
    argument.push(Title); //Title 2

    let FromDate = jQuery('#inputFromDate').val();
    argument.push(FromDate); //FromDate 3

    let ToDate = jQuery('#inputToDate').val();
    argument.push(ToDate); //ToDate 4

    let Rule = jQuery('#inputRule').val();
    argument.push(Rule); //Rule 5

    let IsStoped = '';
    if ($("#inputIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped); //IsStoped 6

    let Note = jQuery('#inputNote').val();
    argument.push(Note); //Note 7



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/TeamMember.asmx/TeamMembers_Sp_Upd";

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
                Member_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divMember", "before");
            }
        }
    );

}

//delete
function Member_delete(argu) {
    let TeamQID;
    let MemberQID;

    argu = argu.split(',');

    TeamQID = argu[0];
    MemberQID = argu[1];

    jQuery('#inputhiddenTeamQID').val(TeamQID);
    jQuery('#inputhiddenMemberQID').val(MemberQID);
}
function Member_Delete_Confirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let TeamQID = $('#inputhiddenTeamQID').val();
    let MemberQID = $('#inputhiddenMemberQID').val();

    var argument = [];
    argument.push(TeamQID);//iDeleteRelatedData
    argument.push(MemberQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prj/TeamMembers.asmx/TeamMembers_Sp_Del";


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
                Member_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputhiddenTeamQID').val('');
    $('#inputhiddenMemberQID').val('');

    //basictab
    jQuery('#inputTeamQID').val('');
    jQuery('#inputMemberQID').val('');
    jQuery('#inputTitle').val('');
    jQuery('#inputFromDate').val('');
    jQuery('#inputToDate').val('');
    jQuery('#inputRule').val('');
    jQuery('#inputIsStoped').val('');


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

//init
function InitMember() {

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
                Member_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewMember() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    selectTeamCommands();
    selectMembersCommands();
}

function selectTeamCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadTeamQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadTeamQID").addClass(["d-none"]);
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

function initTeamCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupTeamQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectTeamQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupTeamQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupTeamQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let TeamQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        TeamQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupTeamQIDoption').append(TeamQIDoption);
    $("#selectTeamQID").val('');
}

function selectMembersCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadMemberQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadMemberQID").addClass(["d-none"]);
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
    argument.push('');//iQID
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('Order By ContactQID_Name ASC');//Order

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
                initMembersCommands(response.d);
                $("#loadMemberQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectMemberQID", "after");
            }
        });


}

function initMembersCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupMemberQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectMemberQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupMemberQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupMemberQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let MemberQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        MemberQIDoption += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupMemberQIDoption').append(MemberQIDoption);
    $("#selectMemberQID").val('');
}