jQuery(window).ready(
    function () {
        InitLettersOfGuaranteeComand();
       
    }
);

//ShowCurrencies
function Currencies_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];

    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";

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
                ShowCurrencies(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowCurrencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectCurrencyB').html('');
    $('#selectCurrencyB').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrencyB').append(optionCurrancy);

    }
}

//Cycle
function Cycles_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    
    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];

    argument.push('');//iQID
    argument.push('');//AccountantQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Cycle.asmx/iGld_Letters_Of_Guarantee_Cycle_Qry";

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
                ShowCycles(response.d);
                //CycleStatus_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowCycles(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#SelectCycle').html('');
    $('#SelectCycle').append('<option value="">Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Description = row.Description;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Description + '</option>';

        $('#SelectCycle').append(optionCurrancy);

    }
}

//GranteeQID
function selectGranteeCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let grantee = jQuery('#SelectGrantee').val();

    if (grantee !== 'Load') {
        return;
    }

    jQuery('#loadGrantee').remove();

    jQuery('#loadGrantee').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let argument = [];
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
    //let RepQID = $('#inputhiddenRep').val();
    //argument.push(RepQID);//RepQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Cycle.asmx/iGld_Letters_Of_Guarantee_Cycle_Qry";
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
        granteeoption += '<option value="' + iQID + '">' + GranteeName + '</option>\n';
    }
    granteeoption += '</optgroup>';
    jQuery('#SelectGrantee').append(granteeoption);
}

//ShowAccountants
function Accountnts_Check_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];

    argument.push('');//iQID
    argument.push('');//ContactQID
    //argument.push('');//iAccountQID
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
                 $('#inputhiddenAccountents').val(response.d);
               
                GetAccountnts(response.d);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function GetAccountnts(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //var rowuser = CurrentAccountant.iData[0];
    var iQID = row["iQID"];
    var Name = row["ContactQID_Name"];

    let CurrentAccountantQID = $('#inputhiddenAccountantQID').val();
    let CurrentAccountantName = $('#inputhiddenAccountant').val();

    if (CurrentAccountantQID === '')
        $('#inputhiddenAccountantQID').val(iQID);

    if (CurrentAccountantName === '')
        $('#inputhiddenAccountant').val(Name);

    jQuery('#labelAccountantQID').text(Name);
}

//get iAccount
function Account_Check_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];

    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Reps.asmx/iCnt_Reps_Sp_Qry";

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
                
                GetiAccount(response.d);
                

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function GetiAccount(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //var rowuser = CurrentAccountant.iData[0];
    var iAccountQID = row["iAccountQID"];
    var iQID = row["iQID"];

    let CurrentAccountQID = $('#inputhiddeniAccount').val();
    let CurrentRep = $('#inputhiddenRep').val();

    if (CurrentAccountQID === '')
        $('#inputhiddeniAccount').val(iAccountQID);

    if (CurrentRep === '')
        $('#inputhiddenRep').val(iQID);

    Bank_Qry();
    
}

//ShowBank 
function Bank_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();



    var Entrycred;
    var rep = jQuery('#inputhiddenRep').val();
    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];


    argument.push(''); //iQID
    argument.push(''); //BirthZoneQID
    argument.push(''); //MaritalQID
    argument.push(''); //ReligionQID
    argument.push(''); //NationalityQID
    argument.push(''); //MilitaryQID
    argument.push(''); //BusinessQID
    argument.push(''); //BloodGroupQID
    argument.push(''); //JobQID
    argument.push(''); //SecondNationalityQID
    argument.push(''); //ZoneQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push(''); //DivisionQID
    argument.push(''); //SectorQID
    argument.push(''); //SectionQID
    argument.push(''); //GroupQID
    argument.push(''); //TemplateQID
    argument.push(''); //RepQID
    argument.push(''); //Top
    argument.push('[RepQID] IN (\'16DCE6BD-39B2-4EF4-9A9D-DF885DA5A865\' , \'AEFA35E0-D80F-4577-9B69-F72F5A154EDF\')'); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order
    argument.push(''); //Order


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
                showBanks(response.d);
                show_Guarantee_bank(response.d);
                showBanksearch(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function showBanks(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectBank').html('');
    $('#selectBank').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        let optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectBank').append(optionCurrancy);

    }
}
function showBanksearch(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#BankQIDSearch').html('');
    $('#BankQIDSearch').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#BankQIDSearch').append(optionCurrancy);

    }
}
function show_Guarantee_bank(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectGranteeBank').html('');
    $('#selectGranteeBank').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectGranteeBank').append(optionCurrancy);
    }
}

//show Contact selectContact
function contact_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadContact').remove();

    jQuery('#loadContact').removeClass(["d-none"]);
    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];

    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');

    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
    argument.push('');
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
                show_contact(response.d);
                show_contact2(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function show_contact(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectContact').html('');
    $('#selectContact').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectContact').append(optionCurrancy);

    }
}

function show_contact2(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#ContactQID').html('');
    $('#ContactQID').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#ContactQID').append(optionCurrancy);

    }
}

//show Cycle Status
function CycleStatus_Qry() {
    //
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

  

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];
    let Cycle = jQuery('#SelectCycle').val();
    argument.push(Cycle);//Cycleqid
    argument.push('');//StatusID
    argument.push('');//AccountantQID
    argument.push('');//
    argument.push('');//
    argument.push('');//
    argument.push('');//Order
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Cycle_Status.asmx/iGld_Letters_Of_Guarantee_Cycle_Status_Qry";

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
                show_cycle(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function show_cycle(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#SelectCycleStatus').html('');
    $('#SelectCycleStatus').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var StatusID = row.StatusID;
        var optioncycle = '<option value="' + StatusID + '">' + Name + '</option>';

        $('#SelectCycleStatus').append(optioncycle);

    }
}

function InitLettersOfGuaranteeComand() {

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
                //Currencies_Qry();
                Account_Check_Qry();
                Accountnts_Check_Qry();
                Cycles_Qry();
                contact_Qry();
                //CycleStatus_Qry();
                Bank_Qry();
               
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}