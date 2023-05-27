function GetCurrentAccountant() {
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
    argument.push('');//ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('true');//Current Accountant
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                GetAccountantQID(response.d);
                let AccountantLbl = jQuery('#CurrentAccountantLbl').html();
                if (AccountantLbl.includes('Loading...'))
                    return;
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });
}

function GetAccountantQID(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        let Accountant = $('#inputhiddenAccountant').val();

        if (Accountant === '')
            $('#inputhiddenAccountant').val(iQID);

        //jQuery('#labelAccountantQID').text(iQID);
        jQuery('#CurrentAccountantLbl').text(ContactQID_Name);
    }
}

function GenrateLangTabs() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var data = { Credential: arr };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/GenrateLangTabs";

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
                ShowLanguage(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divCheques", "before");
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

function initStatusCommands(CycleQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    if (CycleQID === 'Load' || CycleQID === '') {
        return;
    }

    jQuery('#loadStatus').removeClass(["d-none"]);

    var argument = [];
    argument.push(CycleQID); //CycleQID
    argument.push(''); //StatusID
    argument.push(''); //AccountantQID
    argument.push('');//Top
    if (iQID === '' || iQID === null || iQID === "undefined")
        argument.push('StatusID NOT IN (SELECT SID FROM [iGld].[Cheques_Status] WHERE ChequeQID = \'' + iQID + '\')');//Where
    else
        argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Cycle_Status.asmx/iGld_Cheques_Cycle_Status_Sp_Qry_Filter";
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
                initStatus(response.d);
                $("#loadStatus").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function initStatus(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#statusOptions').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }


    let chartData = '';

    if (rows.iData.length === 0) {
        $("#btnApplyStatus").attr("disabled", "true");
        $("#warnCycleQIDLbl").removeClass(["d-none"]);
        chartData += '<p> No Data To Provide</p>\n';
    }
    else $("#warnCycleQIDLbl").addClass(["d-none"]);

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let CycleQID = row["CycleQID"];
        let StatusID = row["StatusID"];
        let iUID = row["iUID"];
        let StatusName = row["Name"];

        let pKeys = CycleQID + ',' + StatusID;
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + pKeys + '" class="btn btn-block btn-outline-dark" onclick="checkSelectedStatus(this.name);">' + StatusName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#statusOptions').append(chartData);
}

function ChequesStatus_Qry(ChequeQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#StatusLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    //let ChequeQID = $('#inputhiddenCheque').val();
    argument.push(ChequeQID); //ChequeQID
    argument.push(''); //SID
    argument.push(''); //AccountantQID
    argument.push(''); //BankQID
    argument.push(''); //GranteeQID
    argument.push(''); //GranteeBankQID
    argument.push(''); //ContactQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CycleQID
    argument.push(''); //StatusID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_ViewQry";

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
                ShowChequesStatusResults(response.d);
                ShowChequesStatus(response.d);
                $("#StatusLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });


}

function ShowChequesStatus(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#tbodyStatus').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChequeQID = row["ChequeQID"];
        var SID = row["SID"];
        var StatusID = row["StatusID"];
        var StatusID_Name = row["StatusID_Name"];
        var IsFinished = row["IsFinished"];
        var StatusDate = row["StatusDate"];
        var Value = row["Value"];

        let showModalDel = "$('#delDetailModal').modal('show');";
        let showModalFinish = "$('#delFinishStatusModal').modal('show');";

        rowdetails += '<tr class="align-content-center"  id="' + ChequeQID + '-' + SID + '-tr">';

        rowdetails += '<td class="align-middle" id ="' + ChequeQID + '-' + SID + '-StatusID_NameField">' + StatusID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChequeQID + '-' + SID + '-StatusDateField">' + StatusDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChequeQID + '-' + SID + '-ValueField">' + Value + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls        
        if (IsFinished === true || IsFinished === 'True')
            rowdetails += '';
        else {
            rowdetails += '<button class="btn btn-primary waves-effect waves-light btn-sm btn-circle m-2" name="' + ChequeQID + ',' + SID + '" onclick="Get_ChequesStatus(this.name);' + showModalFinish + '" type="button"><i class="ti-check-box"></i></button>';
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" name="' + ChequeQID + ',' + SID + '" onclick="Get_ChequesStatus(this.name);' + showModalDel + '" type="button"><i class="ti-trash"></i></button>';
        }
        //end table row
        rowdetails += '</td>';
        rowdetails += '</tr>';
    }
    $('#tbodyStatus').append(rowdetails);

}

function ShowChequesStatusResults(result) {

    var rows = JSON.parse(result);

    var detailRecords = jQuery('#btnRecordsNodetail').html();
    jQuery('#btnRecordsNodetail').html('');
    var detailResult = jQuery('#btnResultOfRecordsdetail').html();
    jQuery('#btnResultOfRecordsdetail').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnRecordsNodetail').append(tRecords);
    $('#btnResultOfRecordsdetail').append(tResult);

}

function Get_ChequesStatus(argus) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = argus.split(',', 2);
    let ChequeQID = Argus[0];
    let SID = Argus[1];

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push(ChequeQID); //ChequeQID
    argument.push(SID); //SID
    argument.push(''); //AccountantQID
    argument.push(''); //BankQID
    argument.push(''); //GranteeQID
    argument.push(''); //GranteeBankQID
    argument.push(''); //ContactQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CycleQID
    argument.push(''); //StatusID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Qry";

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
                getChequeStatus(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });


}

function getChequeStatus(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }


    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ChequeQID = row["ChequeQID"];
        let SID = row["SID"];

        $('#inputhiddenCheque').val(ChequeQID);
        $('#inputhiddenChequesStatus').val(SID);

    }

}

//save
function ChequesStatus_Save() {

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
    // Cheques_update();
    let ChequeQID = $('#inputhiddenCheque').val();
    let SID = $('#inputhiddenChequesStatus').val();
    let event = '';

    let CycleStatus = $('#inputhiddenStatusID').val();
    var Argus = CycleStatus.split(',', 2);
    let CycleQID = Argus[0];
    let StatusID = Argus[1];

    if (SID === '') {
        argument.push(ChequeQID);//ChequeQID   0
        argument.push('');//SID   2
        event = 'Insert';

    }
    let StatusDate = jQuery('#inputDateDetail').val();
    argument.push(StatusDate); //StatusDate
    argument.push(''); //iUID
    let ChequeNo = jQuery('#inputChequeNo').val();
    argument.push(ChequeNo);//ChequeNo   
    let AccountantQID = $('#inputhiddenAccountant').val();
    argument.push(AccountantQID);//AccountantQID     5
    let ContactQID = jQuery('#SelectGrantee').val();
    argument.push(ContactQID); //ContactQID
    let GranteeBankQID = jQuery('#selectGranteeBankSTATUS').val();
    argument.push(GranteeBankQID); //GranteeBankQID
    argument.push(''); //CurrencyQID
    argument.push(''); //Exchange
    argument.push(0); //ExchangeValue
    let Value = jQuery('#inputValueDetail').val();
    if (Value === 0 || Value === '0' || Value === '')
        Value = 0;
    argument.push(Value); //Value
    argument.push(0); //LocalValue
    argument.push(''); //ValueText
    argument.push(''); //LocalValueText    
    argument.push(CycleQID); //CycleQID
    argument.push(StatusID); //StatusID
    let Notes = jQuery('#textareaDetailNotes-Standatd0').val();
    argument.push(Notes); //Notes
    //let Impact = $("input[name='RadioImpact']:checked").val();
    argument.push('D');//Impact     5
    argument.push(false); //IsFinished
    argument.push('');//iModify 51


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Upd";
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
                console.log(response.d);
                ChequesStatus_Qry(ChequeQID);
                $('#accStatusList').collapse('show');
                if (event === 'Insert') AlertDissmissalText('Cheque Status Saved Successfully!', "Success", "#divCheques", "before");
                else AlertDissmissalText('Cheque Status Updated Successfully!', "Success", "#divCheques", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}