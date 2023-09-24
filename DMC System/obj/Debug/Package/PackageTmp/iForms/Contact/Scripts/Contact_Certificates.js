//Save
function Contact_Certificates_Save() {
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

    let ContactCertificateQID = $('#inputhiddenContact_Certificate').val();
    let _ContactQID = $('#SelectContact').val();
    let _CertificateQID = $('#SelectCertificate').val();
    let event = '';

    if (ContactCertificateQID === '') {
        argument.push(_ContactQID);//ContactQID   0
        argument.push(_CertificateQID);//CertificateQID   1
        event = 'Insert';
    }
    else {
        argument.push(_ContactQID);//ContactQID  0
        argument.push(_ContactQID);//ContactQIDOld 1
        argument.push(_CertificateQID);//CertificateQID  2
        argument.push(_CertificateQID);//CertificateQIDOld 3
        event = 'Update';
    }
    var standardDiv = jQuery('#CertificateDataTabStandard');
    
    let Date = jQuery('#inputCertificateDate').val();
    argument.push(Date);//Date     4

    let Expiration = jQuery('#inputCertificateExpiration').val();
    argument.push(Expiration);//Expiration     5

    let Degree = jQuery('#inputCertificateDegree').val();
    argument.push(Degree);//Degree    6

    var Notes = standardDiv.find('#textareaCertificateNotes').val();
    argument.push(Notes);//Notes     7
          
    argument.push('');//iModify     8

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (ContactCertificateQID === '') {
        srv = "/iServices/Core/Cnt/Contact_Certificates.asmx/iCnt_Contact_Certificates_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Certificates.asmx/iCnt_Contact_Certificates_Sp_Upd";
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
                saveTableLocalizations(response.d);
                if (ContactCertificateQID === '') ShowNewContact_Certificate(response.d);
                else UpdateContact_CertificateRow(response.d);
                clearCertificateForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Certificate(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var CertificateQID = row["CertificateQID"];
        var Degree = row["Degree"];
        var CertificateQID_Name = row["CertificateQID_Name"];
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + CertificateQID + '-Certificatetr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CertificateQID  + '-CertificateQID_NameField">' + CertificateQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CertificateQID  + '-DegreeField">' + Degree + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + CertificateQID + '" onclick="Contact_Certificates_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addCertificate-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + CertificateQID + '" onclick="Contact_Certificates_View(' + "'DeleteCick'" + ', this.name);" data-target="#delCertificateModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Certificate').prepend(newrowdetails);

}

function UpdateContact_CertificateRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    if (row === undefined)
        return;
    let ContactQID = row["ContactQID"];
    let CertificateQID = row["CertificateQID"];
    let Degree = row["Degree"];
    let CertificateQID_Name = row["CertificateQID_Name"];

    var UpdRow = jQuery('#' + ContactQID + '-' + CertificateQID + '-Certificatetr');

    UpdRow.find('#' + ContactQID + '-' + CertificateQID  + '-CertificateQID_NameField').text(CertificateQID_Name);
    UpdRow.find('#' + ContactQID + '-' + CertificateQID  + '-DegreeField').text(Degree);

}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);

     
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var ContactQID = $('#SelectContact').val();
    var CertificateQID = $('#SelectCertificate').val();

    var keysArgu = [ContactQID, CertificateQID];

    let Key1St = keysArgu[0];
    let Key2Nd= keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Certificates]';
    langArgu.push(ObjectName);//CertificateQID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaCertificateNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Certificates_Delete() {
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
    let CertificateQID = $('#inputhiddenCertificate').val();

    argument.push(ContactQID);//ContactQID 
    argument.push(CertificateQID);//CertificateQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Certificates.asmx/iCnt_Contact_Certificates_Sp_Del";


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
                jQuery('#' + ContactQID + '-' + CertificateQID + '-Certificatetr').remove();
                $('#inputhiddenCertificate').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Certificate(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let CertificateQID = row["CertificateQID"];
    $('#inputhiddenCertificate').val(CertificateQID);

}

//Qry
function Contact_Certificates_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_CertificatesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 
    argument.push('');//CertificateQID 
    let Top = 'Top ' + jQuery('#inputTopCertificates').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchCertificates').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Certificates.asmx/iCnt_Contact_Certificates_Sp_Qry";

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
                ShowContact_CertificateResults(response.d);
                ShowContact_Certificate(response.d);
                $("#Contact_CertificatesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_CertificateResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnResultOfRecordsCertificates').html();
    jQuery('#btnResultOfRecordsCertificates').html('');
    var Result = jQuery('#btnRecordsNoCertificates').html();
    jQuery('#btnRecordsNoCertificates').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnResultOfRecordsCertificates').append(tRecords);
    $('#btnRecordsNoCertificates').append(tResult);

}

function ShowContact_Certificate(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Certificate').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var CertificateQID = row["CertificateQID"];
        var Degree = row["Degree"];
        var CertificateQID_Name = row["CertificateQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + CertificateQID + '-Certificatetr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CertificateQID  + '-CertificateQID_NameField">' + CertificateQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + CertificateQID  + '-DegreeField">' + Degree + '</td>';

        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + CertificateQID + '" onclick="Contact_Certificates_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addCertificate-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + CertificateQID + '" onclick="Contact_Certificates_View(' + "'DeleteCick'" + ', this.name);" data-target="#delCertificateModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Certificate').append(rowdetails);

}

//View
function Contact_Certificates_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let CertificateQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(CertificateQID);//CertificateQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Certificates.asmx/iCnt_Contact_Certificates_Sp_Qry";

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
                    ViewContact_Certificate(response.d);
                    ViewCertificateSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Certificate(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ViewContact_Certificate(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    let ContactQID = row["ContactQID"];
    let CertificateQID = row["CertificateQID"];
    let Date = row["Date"];
    let Expiration = row["Expiration"];
    let Degree = row["Degree"];
    let Notes = row["Notes"];
    let iAccountQID = row["iAccountQID"];
    let ContactQID_Name = row["ContactQID_Name"];
    let CertificateQID_Name = row["CertificateQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    $('#inputhiddenCertificate').val(CertificateQID);
    $('#inputhiddenContact_Certificate').val(ContactQID + "|" + CertificateQID);
    //basictab  
    jQuery('#inputCertificateDegree').val(Degree); 
    
    $("#inputCertificateDate").val(Date);
    $("#inputCertificateDate").on('dp.change', function (e) {
        $(this).val(Date);
    });

    $("#inputCertificateExpiration").val(Expiration);
    $("#inputCertificateExpiration").change(function () {
        $(this).val(Expiration);
    });

    var standardDiv = jQuery('#CertificateDataTabStandard');
    standardDiv.find('#textareaCertificateNotes').val(Notes);
   
    //systemtab
    jQuery('#labelCertificateQID').text(CertificateQID);    
    //trackingtab
    jQuery('#labelCertificateiAccountQID').text(iAccountQID);
    jQuery('#labelCertificateiEntry').text(iEntry);
    jQuery('#labelCertificateiEntryTime').text(iEntryTime);
    jQuery('#labelCertificateiEntrySystem').text(iEntrySystem);
    jQuery('#labelCertificateiEntryDevice').text(iEntryDevice);
    jQuery('#labelCertificateiModify').text(iModify);
    jQuery('#labelCertificateiModifyTime').text(iModifyTime);
    jQuery('#labelCertificateiModifySystem').text(iModifySystem);
    jQuery('#labelCertificateiModifyDevice').text(iModifyDevice);

}

function ViewCertificateSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var CertificateQID = row["CertificateQID"];
    var CertificateQID_Name = row["CertificateQID_Name"];
    
    if (CertificateQID !== '') {
        let certificatesoption = '<optgroup id="optgroupSelectedcertificatesoptions" label="Selected Certificate">\n';
        certificatesoption += '<option value="' + CertificateQID + '">' + CertificateQID_Name + '</option>\n';
        certificatesoption += '</optgroup>';
        jQuery('#SelectCertificate').prepend(certificatesoption);
        jQuery('#SelectCertificate').val(CertificateQID);
        $("#SelectCertificate").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
        
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let ContactQID = jQuery('#SelectContact').val();
    let CertificateQID = $('#inputhiddenCertificate').val();
    let ObjectName = '[iCnt].[Contact_Certificates]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');

        if (ColumnName === 'Notes')
            langDiv.find('#textareaNotes').val(DataText);
    }


}

//Clear
function clearCertificateForm() {
    $('#inputhiddenContact_Certificate').val('');
    $('#inputhiddenCertificate').val('');
    jQuery('#inputCertificateDegree').val('');
    jQuery('#inputCertificateDate').val('');
    jQuery('#inputCertificateExpiration').val('');
      
    jQuery('#SelectCertificate').val('');
    $("#SelectCertificate").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcertificatesoptions").remove();   
    
    var standardDiv = jQuery('#CertificateDataTabStandard');
    standardDiv.find('#textareaCertificateNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#textareaCertificateNotes').val('');

    }
}
