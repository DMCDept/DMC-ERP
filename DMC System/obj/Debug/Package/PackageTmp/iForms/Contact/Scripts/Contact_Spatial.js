jQuery(window).ready(
    function () {
        InitContact_Spatial();
    }
);

//Save
function Contact_Spatial_Save() {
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

    let ContactQID = jQuery('#SelectContact').val();
    let SpatialDateTime = $('#inputhiddenContact_Spatial').val();
    let event = '';

    if (SpatialDateTime === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push('');//SpatialDateTime   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(SpatialDateTime);//SpatialDateTime  2
        argument.push(SpatialDateTime);//SpatialDateTimeOld 3
        event = 'Update';
    }
    getContactName(ContactQID);
    
    var Latitude = jQuery('#inputLatitude').val();
    argument.push(Latitude);//Latitude    4

    var longitude = jQuery('#inputlongitude').val();
    argument.push(longitude);//longitude    5

    let Confirmed = '';
    if ($("#checkboxConfirmed").is(':checked'))
        Confirmed = true; 
    else
        Confirmed = false;
    argument.push(Confirmed);//Confirmed    6

    argument.push('');//iModify     7

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SpatialDateTime === '') {
        srv = "/iServices/Core/Cnt/Contact_Spatial.asmx/iCnt_Contact_Spatial_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Spatial.asmx/iCnt_Contact_Spatial_Sp_Upd";
    }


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
                if (SpatialDateTime === '') ShowNewContact_Spatial(response.d);
                else UpdateContact_SpatialRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Contact Spatial Saved Successfully!', "Success", "#divContact_Spatial", "before");
                else AlertDissmissalText('Contact Spatial Updated Successfully!', "Success", "#divContact_Spatial", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Spatial", "before");
            }
        });
}

function getContactName(ContactQID) {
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
    argument.push(ContactQID);//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";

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
                initContactName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Spatial", "before");
            }
        });


}

function initContactName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ContactQID = row["iQID"];
    var ContactQID_Name = row["Name"];

    $('#inputhiddenContactName').val(ContactQID_Name);
} 

function ShowNewContact_Spatial(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SpatialDateTime = row["DateTime"];
        var ContactQID_Name = row["ContactQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SpatialDateTime + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SpatialDateTime + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SpatialDateTime + '-SocialField">' + Social + '</td>';
               
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SpatialDateTime + '" onclick="Contact_Spatial_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SpatialDateTime + '" onclick="Contact_Spatial_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Spatial').prepend(newrowdetails);

}

function UpdateContact_SpatialRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var ContactQID = row[0];
    var SpatialDateTime = row[2];

    $('#inputhiddenContact').val(ContactQID);
    $('#inputhiddenContact_Spatial').val(SpatialDateTime);
    var UpdRow = jQuery('#' + ContactQID + '-' + SpatialDateTime + '-tr');

    var ContactQID_Name = $('#inputhiddenContactName').val();

    UpdRow.find('#' + ContactQID + '-' + SpatialDateTime + '-ContactQID_NameField').text(ContactQID_Name);
   
}

//Delete
function Contact_Spatial_Delete() {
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


    let ContactQID = $('#inputhiddenContact').val();
    let SpatialDateTime = $('#inputhiddenContact_Spatial').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(SpatialDateTime);//SpatialDateTime  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Spatial.asmx/iCnt_Contact_Spatial_Sp_Del";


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
                $('#inputhiddenContact_Spatial').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Contact Spatial, it is Already Used!', "Danger", "#divContact_Spatial", "before");
                else {
                    Contact_Spatial_Qry('Search');
                    AlertDissmissalText('Contact Spatial Deleted Successfully!', "Warning", "#divContact_Spatial", "before");
                }
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Spatial", "before");
            }
        });

}

function DeleteContact_Spatial(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ContactQID = row["ContactQID"];
    let SpatialDateTime = row["SpatialDateTime"];
    $('#inputhiddenContact').val(ContactQID);    
    $('#inputhiddenContact_Spatial').val(SpatialDateTime);

}

//Qry
function Contact_Spatial_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_SpatialLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ContactQID 
    argument.push('');//SpatialDateTime 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Spatial.asmx/iCnt_Contact_Spatial_Sp_Qry";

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
                ShowContact_SpatialResults(response.d);
                ShowContact_Spatial(response.d);
                $("#Contact_SpatialLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Spatial", "before");
            }
        });


}

function ShowContact_SpatialResults(result) {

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
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowContact_Spatial(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Spatial').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SpatialDateTime = row["SpatialDateTime"];
        var ContactQID_Name = row["ContactQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SpatialDateTime + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SpatialDateTime + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SpatialDateTime + '" onclick="Contact_Spatial_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SpatialDateTime + '" onclick="Contact_Spatial_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Spatial').append(rowdetails);

}


//View
function Contact_Spatial_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let SpatialDateTime = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(SpatialDateTime);//SpatialDateTime  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Spatial.asmx/iCnt_Contact_Spatial_Sp_Qry";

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
                    ViewContact_Spatial(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Spatial(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Spatial", "before");
            }
        });


}

function ViewContact_Spatial(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ContactQID = row["ContactQID"];
    var SpatialDateTime = row["DateTime"];
    var Latitude = row["Latitude"];
    var longitude = row["longitude"];
    var Confirmed = row["Confirmed"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Spatial').val(SpatialDateTime);
    $('#inputhiddenContactName').val(ContactQID_Name);
    

    //var standardDiv = jQuery('#DataTabStandard');
    //var basicDiv = jQuery('#basictab');

    //basictab   
    // jQuery('#inputLatitude').val(Latitude);
    // jQuery('#inputlongitude').val(longitude);

    if (Confirmed === true || Confirmed === 'True')
        $("#checkboxConfirmed").prop("checked", true);
    else
        $("#checkboxConfirmed").prop("checked", false);
       
    //systemtab
    jQuery('#labelSpatialDateTime').text(SpatialDateTime);
    jQuery('#labelContactQID').text(ContactQID);

    jQuery('#labelLatitude').text(Latitude);
    jQuery('#labellongitude').text(longitude);

    //trackingtab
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

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Spatial", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ContactQID = row["ContactQID"];
    var ContactQID_Name = row["ContactQID_Name"];

        let contactoption = '<optgroup id="optgroupSelectedcontactoptions" label="Selected Contact">\n';
        contactoption += '<option value="' + ContactQID + '">' + ContactQID_Name + '</option>\n';
        contactoption += '</optgroup>';
        jQuery('#SelectContact').prepend(contactoption);
        jQuery('#SelectContact').val(ContactQID);
        $("#SelectContact").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
}

//Clear
function clearForm() {
    jQuery('#inputLatitude').val("");
    jQuery('#inputlongitude').val("");
    $("#checkboxConfirmed").prop("checked", false);

    jQuery('#SelectContact').val('');
    $("#SelectContact").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcontactoptions").remove();
        
    $('#inputhiddenContact_Spatial').val('');
}

//init
function InitContact_Spatial() {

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
                Contact_Spatial_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

