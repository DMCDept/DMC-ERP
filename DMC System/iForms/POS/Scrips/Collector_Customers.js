jQuery(window).ready(
    function () {
        InitCollectorUnit();

    }
);

//Qry
function Collector_Customer_Qry() {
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

    $('#inputhiddenCollector').val($('#inputhiddeniQID').val());
    let CollectorQID = $('#inputhiddenCollector').val();
    argument.push(CollectorQID);//
    if (faltyValue(CollectorQID))
        return;
    //let CustomerQID = $('#SelectCustomer').val();
    let CustomerQID = $('#inputhiddenCustomer').val();    
    if (faltyValue(CustomerQID)) {
        argument.push('');// CustomerQID
    }
    else
    {
        argument.push(CustomerQID);//
    }
    argument.push('');// SID
    let top = 'Top 100';
    argument.push(top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchDetail').val();
    if (!faltyValue(Keyword))
        Keyword = `%${Keyword}`;
    argument.push(Keyword);//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Collector_Customers.asmx/POS_Collector_Customers_Sp_Qry";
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
                ShowCollector_Customer(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollector_Customers_Grid", "before");
            }
        });


}
function clear_UQry() {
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
    $('#inputhiddenCollector').val($('#inputhiddeniQID').val());
    let CollectorQID = $('#inputhiddenCollector').val();
    argument.push(CollectorQID);//
    if (faltyValue(CollectorQID))
        return;
    //let CustomerQID = $('#SelectCustomer').val();
    //argument.push(CustomerQID);//
    //if (faltyValue(CustomerQID))
    //    return;
    argument.push('');// CustomerQID
    argument.push('');// SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Collector_Customers.asmx/POS_Collector_Customers_Sp_Qry";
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
                ShowCollector_Customer(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCollector", "before");
            }
        });
}

function ShowCollector_Customer(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCollectorCustomer').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollector_Customers_Grid", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var CollectorQID = row["CollectorQID"];
        var CustomerQID = row["CustomerQID"];
        var SID = row["SID"];       
        var Start = row["Start"];       
        var End = row["End"];     
        let CollectorQID_Name = row["CollectorQID_Name"];
        let CustomerQID_Name = row["CustomerQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-CollectorQID_NameField">' + CollectorQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-CustomerQID_NameField">' + CustomerQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-SIDField">' + SID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-StartField">' + Start + '</td>';
        rowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-EndField">' + End + '</td>k';
        /*rowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-IsActiveField">' + IsActive + '</td>';*/
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<button type="button" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + CollectorQID + ';' + CustomerQID + ';' + SID + '" onclick="Collector_Customer_View(' + "'ViewCick'" + ', this.name);"><i class="ti-pencil-alt"></i></button>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + CollectorQID + ';' + CustomerQID + ';' + SID + '" onclick="Collector_Customer_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal1" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyCollectorCustomer').append(rowdetails);

}


//view
function Collector_Customer_View(event,argu ) {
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
    var argus = argu.split(';');
    var CollectorQID = argus[0];
    var CustomerQID = argus[1];
    var SID = argus[2];

    argument.push(CollectorQID);//CollectorQID
    argument.push(CustomerQID);//CustomerQID
    argument.push(SID);//SID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Collector_Customers.asmx/POS_Collector_Customers_Sp_Qry";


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
                    ViewCollector_Customer(response.d);
                }
                if (event === 'DeleteCick') {
                    Collector_Customer_Delete(response.d);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        });


}
function ViewCollector_Customer(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollector_Customers_Grid", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let CollectorQID = row["CollectorQID"];
    let CustomerQID = row["CustomerQID"];
    let CollectorQID_Name = row["CollectorQID_Name"];
    let CustomerQID_Name = row["CustomerQID_Name"];
    let SID = row["SID"];
    let Start = row["Start"];
    let End = row["End"];
    let IsActive = row["IsActive"];
   
    let iAccountQID = row["iAccountQID"];
    let iEntryTime = row["iEntryTime"];
    

    $('#inputhiddenCollector').val(CollectorQID);

    let CustomerQIDoption = '<option id="optgroupSelectCustomeroptions" value="' + CustomerQID + '"  disapled>' + CustomerQID_Name + '</option>\n';
    jQuery('#SelectCustomer').append(CustomerQIDoption);
    jQuery('#SelectCustomer').val(CustomerQID);
    $("#SelectCustomer").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    $('#inputhiddenCustomer').val(CustomerQID);
    $('#inputhiddenSID').val(SID);
    jQuery('#inputStart').val(Start);
    jQuery('#inputEnd').val(End);
    if (isTruth(IsActive))
        $("#checkboxCustomerIsActive").prop("checked", true);
    else
        $("#checkboxCustomerIsActive").prop("checked", false);
    

    $('#fileUploadContianer').html('');
    $("#filesTab").removeClass(["disabled"]);

    let path = window.location.href.split('/');
    let ReferenceModule = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe class="embed-responsive-item" src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${ChartQID}|,SourceQID2:|${CollectorQID}|,SourceQID3:|${iQID}|,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${iEntryTime}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);
        
   
}

//insert
function Collector_Customer_Save() {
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

    $('#inputhiddenCollector').val($('#inputhiddeniQID').val());
    let CollectorQID = $('#inputhiddenCollector').val();
    argument.push(CollectorQID);//
    if (faltyValue(CollectorQID))
        return;
    let CustomerQID = jQuery('#SelectCustomer').val();
    if (faltyValue(CustomerQID))
        return;
    else
        argument.push(CustomerQID);//CustomerQID

    let event = '';
    let SID = $('#inputhiddenSID').val();
    if (SID === '') {
        argument.push('');//SID 
        event = 'Insert';
    }
    else {
        argument.push(SID);//SID   
        event = 'Update';
    }

    let Start = $("#inputStart").val();
    argument.push(Start); //Start

    let End = $("#inputEnd").val();
    argument.push(End); //End

    let IsActive = '';
    if ($("#checkboxCustomerIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive);
   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Pos/Collector_Customers.asmx/POS_Collector_Customers_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Pos/Collector_Customers.asmx/POS_Collector_Customers_Sp_Upd";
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
                ShowNewCollector_Customer(response.d);                
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#Collector_CustomerForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#Collector_CustomerForm", "before");
            }
        }
    );
}
function ShowNewCollector_Customer(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollector", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let CollectorQID = row["CollectorQID"];
        let CustomerQID = row["CustomerQID"];
        let SID = row["SID"];
        let Start = row["Start"];
        let End = row["End"];
        let CollectorQID_Name = row["CollectorQID_Name"];
        let CustomerQID_Name = row["CustomerQID_Name"];


        newrowdetails += '<tr class="align-content-center" id="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';
        newrowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-CollectorQID_NameField">' + CollectorQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-CustomerQID_NameField">' + CustomerQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-SIDField">' + SID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-StartField">' + Start + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-EndField">' + End + '</td>k';
        /*newrowdetails += '<td class="align-middle" id ="' + CollectorQID + ';' + CustomerQID + ';' + SID + '-IsActiveField">' + IsActive + '</td>';*/
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<button type="button" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + CollectorQID + ';' + CustomerQID + ';' + SID + '" onclick="Collector_Customer_View(' + "'ViewCick'" + ', this.name);"><i class="ti-pencil-alt"></i></button>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + CollectorQID + ';' + CustomerQID + ';' + SID + '" onclick="Collector_Customer_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal1" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
         //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyCollectorCustomer').prepend(newrowdetails);

}

//delete
function Collector_Customer_Delete(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCollector_Customers_Grid", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CollectorQID = row["CollectorQID"];
    var CustomerQID = row["CustomerQID"];
    var SID = row["SID"];
    jQuery('#inputhiddenCollector').val(CollectorQID);
    jQuery('#inputhiddenCustomer').val(CustomerQID);
    jQuery('#inputhiddenSID').val(SID);
}
function Collector_Customer_Delete_confirm() {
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
  
    let CollectorQID = jQuery('#inputhiddenCollector').val();
    let CustomerQID = jQuery('#inputhiddenCustomer').val();
    let SID =  jQuery('#inputhiddenSID').val();

    argument.push(CollectorQID);//iQID     
    argument.push(CustomerQID);//iQID     
    argument.push(SID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Pos/Collector_Customers.asmx/POS_Collector_Customers_Sp_Del";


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
                Collector_Customer_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#Collector_CustomerForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function clearcustomerForm() {
    jQuery('#inputhiddenCollector').val('');
    jQuery('#inputhiddenCustomer').val('');
    jQuery('#inputhiddenSID').val('');

    $('#SelectCustomer').val(''); //CustomerQID
    $("#SelectCustomer").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectCustomeroptions").remove();
    //basictab    
    jQuery('#inputStart').val('');
    jQuery('#inputEnd').val('');
    $("#checkboxCustomerIsActive").prop("checked", true);
   
   
    $('#fileUploadContianer').html('');
    $("#filesTab").addClass(["disabled"]);
}

//init
function InitCollectorUnit() {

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
                Collector_Customer_Qry();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}


function SelectCustomerCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadCustomers').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//StoreQID
    argument.push('');//PriceTierQID
    argument.push('');//TaxQID
    argument.push('');//CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Qry";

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
                initCustomersCommands(response.d);
                $('#loadCustomers').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCustomer", "after");
            }
        });


}

function initCustomersCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectCustomer').html(''); 

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCustomer", "after");
        return;
    }

    jQuery('#optgroupCustomersoptions').remove();

    let Customersoption = '<optgroup id="optgroupCustomersoptions" label="Customer List">\n';

    if (rows.iData.length === 0) {
        Customersoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Customersoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    Customersoption += '</optgroup>';
    jQuery('#SelectCustomer').append(Customersoption);
    jQuery('#inputhiddenCustomer').val(Customersoption);
}

