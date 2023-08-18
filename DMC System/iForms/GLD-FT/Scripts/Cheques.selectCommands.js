//GranteeQID
function selectGranteeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let grantee = jQuery('#SelectGrantee').val();

    if (grantee !== 'Load') {
        jQuery('#reqGranteeQIDLbl').addClass(["d-none"]);
        return;
    }
    jQuery('#loadGrantee').removeClass(["d-none"]);

    jQuery('#optgroupgranteeoptionLoad').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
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
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_CustomersQry";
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
                initGranteeCommands(response.d);
                jQuery('#loadGrantee').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectGrantee", "before");
            }
        });


}

function initGranteeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectGrantee", "before");
        return;
    }

    let granteeoption = '<optgroup id="optgroupgranteeoptions" label="Grantee List">\n';

    if (rows.iData.length === 0) {
        granteeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GranteeName = row["Name"];
        granteeoption += '<option value="' + iQID + '">' + iUID +'-'+ GranteeName + '</option>\n';
    }
    granteeoption += '</optgroup>';
    jQuery('#SelectGrantee').append(granteeoption);
}

////BankQID
//function selectBankCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let bank = jQuery('#selectBank').val();

//    if (bank !== 'Load') {
//        jQuery('#reqBankQIDLbl').addClass(["d-none"]);
//        return;
//    }
//    jQuery('#loadBank').removeClass(["d-none"]);

//    jQuery('#optgroupbankoptionLoad').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    argument.push('');//iQID
//    argument.push('');//BirthZoneQID
//    argument.push('');//MaritalQID
//    argument.push('');//ReligionQID
//    argument.push('');//NationalityQID
//    argument.push('');//MilitaryQID
//    argument.push('');//BusinessQID
//    argument.push('');//BloodGroupQID
//    argument.push('');//JobQID
//    argument.push('');//SecondNationalityQID
//    argument.push('');//ZoneQID
//    argument.push('');//ClassQID
//    argument.push('');//CategoryQID
//    argument.push('');//DivisionQID
//    argument.push('');//SectorQID
//    argument.push('');//SectionQID
//    argument.push('');//GroupQID
//    argument.push('');//TemplateQID
//    argument.push('');//RepQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By Name ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_CustomersQry";
//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initBankCommands(response.d);
//                jQuery('#loadBank').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#selectBank", "before");
//            }
//        });


//}

//function initBankCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#selectBank", "before");
//        return;
//    }

//    let bankoption = '<optgroup id="optgroupbankoptions" label="Bank List">\n';

//    if (rows.iData.length === 0) {
//        bankoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let iUID = row["iUID"];
//        let BankName = row["Name"];
//        bankoption += '<option value="' + iQID + '">' + BankName + '</option>\n';
//    }
//    bankoption += '</optgroup>';
//    jQuery('#selectBank').append(bankoption);
//}

//GranteeBankQID


function selectGranteeBankCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //let granteebank = jQuery('#selectGranteeBank').val();
    //let granteebankstatus = jQuery('#selectGranteeBankSTATUS').val();

    
    
    //if (granteebankstatus !== 'Load') {
    //    jQuery('#reqGranteeBankQIDLblstatus').addClass(["d-none"]);
    //    return;
    //}
    //jQuery('#loadGranteeBank').removeClass(["d-none"]);
    //jQuery('#loadGranteeBankstatus').removeClass(["d-none"]);

    //jQuery('#optgroupgranteebankoptionLoad').remove();
    //jQuery('#optgroupgranteebankoptionLoadstatus').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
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
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_CustomersQry";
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
                //initGranteeBankCommands(response.d);
                initGranteeBankstatusCommands(response.d);
                //jQuery('#loadGranteeBankstatus').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectGranteeBank", "before");
                AlertDissmissalText(err, "Danger", "#selectGranteeBankSTATUS", "before");
            }
        });


}

function initGranteeBankCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectGranteeBank", "before");
        return;
    }

    let granteebankoption = '<optgroup id="optgroupgranteebankoptions" label="Grantee Bank List">\n';

    if (rows.iData.length === 0) {
        granteebankoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GranteeBankName = row["Name"];
        granteebankoption += '<option value="' + iQID + '">' + GranteeBankName + '</option>\n';
    }
    granteebankoption += '</optgroup>';
    jQuery('#selectGranteeBank').append(granteebankoption);
}
function initGranteeBankstatusCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectGranteeBankSTATUS", "before");
        return;
    }

    let granteebankoption = '<optgroup id="optgroupgranteebankoptions" label="Grantee Bank List">\n';

    if (rows.iData.length === 0) {
        granteebankoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let GranteeBankName = row["Name"];
        granteebankoption += '<option value="' + iQID + '">' + iUID +'-'+ GranteeBankName + '</option>\n';
    }
    granteebankoption += '</optgroup>';
    jQuery('#selectGranteeBankSTATUS').append(granteebankoption);
}

//CycleQID
function selectCycleCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cycle = jQuery('#SelectCycle').val();

    if (cycle !== 'Load') {
        jQuery('#reqCycleQIDLbl').addClass(["d-none"]);
        return;
    }
    jQuery('#loadCycle').removeClass(["d-none"]);

    jQuery('#optgroupcycleoptionLoad').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    //let AccountantQID = $('#inputhiddenAccountant').val();

    argument.push(''); //AccountantQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Description ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Cycle.asmx/iGld_Cheques_Cycle_Sp_Qry_Filter";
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
                initCycleCommands(response.d);
                jQuery('#loadCycle').addClass(["d-none"]);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCycle", "before");
            }
        });


}

function initCycleCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCycle", "before");
        return;
    }

    let cycleoption = '<optgroup id="optgroupcycleoptions" label="Cycle List">\n';

    if (rows.iData.length === 0) {
        cycleoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Description = row["Description"];
        cycleoption += '<option value="' + iQID + '">' + Description + '</option>\n';
    }
    cycleoption += '</optgroup>';
    jQuery('#SelectCycle').append(cycleoption);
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
    //let AccountantQID = $('#inputhiddenAccountant').val();
    argument.push(''); //AccountantQID
    argument.push('');//Top
    if (iQID !== '' && iQID !== null && iQID !== "undefined" && iQID !== undefined)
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
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + CycleQID + ',' + StatusID + '" class="btn btn-block btn-outline-dark" onclick="checkSelectedStatus(this.name);" data-toggle="collapse" data-parent="#accordion2" href="#collapse4" aria-expanded="false" aria-controls="collapseFour">' + StatusName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#statusOptions').append(chartData);
}

function checkSelectedStatus(argus) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = argus.split(',', 2);
    let CycleQID = Argus[0];
    let StatusID = Argus[1];

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(CycleQID); //CycleQID
    argument.push(StatusID); //StatusID
    argument.push(''); //AccountantQID
    argument.push('');//Top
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
                initCheckStatus(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function initCheckStatus(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }


    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);
    let CycleQID = row["CycleQID"];
    let StatusID = row["StatusID"];
    let iUID = row["iUID"];
    let StatusName = row["Name"];
    let HasValue = row["HasValue"];

    if (CycleQID != "477D0E95-0902-45CA-B221-FC4332C4E621" && StatusID != "3") {
        $("#selectGranteeBankSTATUS").prop("disabled", false);
        $("#selectGranteeBankSTATUS").html('');
        selectGranteeBankCommands();
    }
    else {
        $("#selectGranteeBankSTATUS").prop("disabled", true);
        $("#selectGranteeBankSTATUS").html('');
        //selectGranteeBankCommands();

    }
       


    if (CycleQID != "8978A155-3883-4105-AB43-99897AB76B5F" && StatusID != "1") {
        $("#selectGranteeBankSTATUS").prop("disabled", false);
        $("#selectGranteeBankSTATUS").html('');
        selectGranteeBankCommands();
    }
    else {
        $("#selectGranteeBankSTATUS").prop("disabled", true);
        $("#selectGranteeBankSTATUS").html('');
         //selectGranteeBankCommands();
    }

    if (HasValue === '' || HasValue === true) {
        $("#btnApplyStatus").removeAttr("disabled");
        $("#reqValueDetailLbl").removeClass(["d-none"]);
    }

    jQuery('#labelStatusName').text(StatusName);

    $('#inputhiddenStatusID').val(CycleQID + ',' + StatusID);

}

function filterAccountantCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadAccountantFilter').removeClass(["d-none"]);

    jQuery('#optgroupaccountantoptions').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push(''); //ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('false');//Order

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
                initAccountantCommands(response.d);
                jQuery('#loadAccountantFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByAccountant", "before");
            }
        });


}

function initAccountantCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByAccountant", "before");
        return;
    }

    let accountantoption = '<optgroup id="optgroupaccountantoptions" label="Accountant List">\n';

    if (rows.iData.length === 0) {
        accountantoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ContactQID_Name = row["ContactQID_Name"];
        accountantoption += '<option value="' + iQID + '">' + iUID  +'-'+ ContactQID_Name + '</option>\n';
    }
    accountantoption += '</optgroup>';
    jQuery('#FilterByAccountant').append(accountantoption);
}
function selectCurrencyCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencyQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadCurrencyQID").addClass(["d-none"]);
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
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";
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
                initCurrencyCommands(response.d);
                $("#loadCurrencyQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCurrencyQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCurrencyQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CurrencyQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CurrencyQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupCurrencyQIDoption').append(CurrencyQIDoption);
    $("#selectCurrencyQID").val('');
}