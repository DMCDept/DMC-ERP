jQuery(window).ready(
    function () {
        InitProduct_Tax();
    }
);

//Save
function Product_Taxes_Save() {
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

    let ProductQID = jQuery('#SelectProduct').val();
    let TaxQID = '';
    let event = '';

    if ($('#inputhiddenProduct_Tax').val() === '') {
        argument.push(ProductQID);//ProductQID   0
        TaxQID = jQuery('#SelectTax').val();
        argument.push(TaxQID);//TaxQID   1
        event = 'Insert';
    }
    else {
        argument.push(ProductQID);//ProductQID  0
        argument.push(ProductQID);//ProductQIDOld 1
        TaxQID = $('#inputhiddenProduct_Tax').val();
        argument.push(TaxQID);//TaxQID  2
        argument.push(TaxQID);//TaxQIDOld 3
        event = 'Update';
    }
    getProductName(ProductQID);
    getTaxDescription(TaxQID);
       
    let IsPercentage = '';
    if ($("#checkboxIsPercentage").is(':checked'))
        IsPercentage = true;
    else
        IsPercentage = false;
    argument.push(IsPercentage);//IsPercentage     4

    let Percentage = jQuery('#inputPercentage').val();
    argument.push(Percentage);//Percentage    5

    let Value = jQuery('#inputValue').val();
    argument.push(Value);//Value    6

    argument.push('');//iModify     7

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if ($('#inputhiddenProduct_Tax').val() === '') {
        srv = "/iServices/Core/Wrm/Product_Taxes.asmx/iWrm_Product_Taxes_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Product_Taxes.asmx/iWrm_Product_Taxes_Sp_Upd";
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
                if ($('#inputhiddenProduct_Tax').val() === '') ShowNewProduct_Tax(response.d);
                else UpdateProduct_TaxRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Product Tax Saved Successfully!', "Success", "#divProduct_Tax", "before");
                else AlertDissmissalText('Product Tax Updated Successfully!', "Success", "#divProduct_Tax", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Tax", "before");
            }
        });
}

function getProductName(ProductQID) {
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
    argument.push(ProductQID); //iQID
    argument.push(''); //RootQID
    argument.push(''); //ExtensionQID
    argument.push(''); //TypeQID
    argument.push(''); //CategoryQID
    argument.push(''); //ClassQID
    argument.push(''); //SeasonQID
    argument.push(''); //FamilyQID
    argument.push(''); //BrandQID
    argument.push(''); //MaterialQID
    argument.push(''); //DegreeQID
    argument.push(''); //VendorQID
    argument.push(''); //OriginQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initProductName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Tax", "before");
            }
        });
}

function initProductName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["iQID"];
    var ProductQID_Name = row["Name"];

    $('#inputhiddenProductName').val(ProductQID_Name); 
} 

function getTaxDescription(TaxQID) {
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
    argument.push(TaxQID);//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Tax/Taxes.asmx/iTax_Taxes_Sp_Qry";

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
                initTaxDescription(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Tax", "before");
            }
        });


}

function initTaxDescription(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var TaxQID = row["iQID"];
    var TaxQID_Description = row["Description"];

    $('#inputhiddenTaxDescription').val(TaxQID_Description);
}

function ShowNewProduct_Tax(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let ProductQID = row["ProductQID"];
        let TaxQID = row["TaxQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let TaxQID_Description = row["TaxQID_Description"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ProductQID + '-' + TaxQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + TaxQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + TaxQID + '-TaxQID_DescriptionField">' + TaxQID_Description + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + TaxQID + '" onclick="Product_Taxes_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + TaxQID + '" onclick="Product_Taxes_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyProduct_Tax').prepend(newrowdetails);

}

function UpdateProduct_TaxRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var ProductQID = row[0];
    var TaxQID = row[2];
    
    $('#inputhiddenProduct').val(ProductQID);
    $('#inputhiddenProduct_Tax').val(TaxQID);
    var UpdRow = jQuery('#' + ProductQID + '-' + TaxQID + '-tr');

    var ProductQID_Name = $('#inputhiddenProductName').val();
    var TaxQID_Description = $('#inputhiddenTaxDescription').val();
    

    UpdRow.find('#' + ProductQID + '-' + TaxQID + '-ProductQID_NameField').text(ProductQID_Name);
    UpdRow.find('#' + ProductQID + '-' + TaxQID + '-TaxQID_DescriptionField').text(TaxQID_Description);
}

//Delete
function Product_Taxes_Delete() {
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


    let ProductQID = $('#inputhiddenProduct').val();
    let TaxQID = $('#inputhiddenProduct_Tax').val();


    argument.push(ProductQID);//ProductQID 
    argument.push(TaxQID);//TaxQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Product_Taxes.asmx/iWrm_Product_Taxes_Sp_Del";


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
                $('#inputhiddenProduct_Tax').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product Tax, it is Already Used!', "Danger", "#divProduct_Tax", "before");
                else {
                    Product_Taxes_Qry('Search');
                    AlertDissmissalText('Product Tax Deleted Successfully!', "Warning", "#divProduct_Tax", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Tax", "before");
            }
        });

}

function DeleteProduct_Tax(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let TaxQID = row["TaxQID"];
    $('#inputhiddenProduct').val(ProductQID);    
    $('#inputhiddenProduct_Tax').val(TaxQID);

}

//Qry
function Product_Taxes_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Product_TaxesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ProductQID 
    argument.push('');//TaxQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Taxes.asmx/iWrm_Product_Taxes_Sp_Qry";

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
                ShowProduct_TaxResults(response.d);
                ShowProduct_Tax(response.d);
                $("#Product_TaxesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Tax", "before");
            }
        });


}

function ShowProduct_TaxResults(result) {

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
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProduct_Tax(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProduct_Tax').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let ProductQID = row["ProductQID"];
        let TaxQID = row["TaxQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let TaxQID_Description = row["TaxQID_Description"];


        rowdetails += '<tr class="align-content-center" id="' + ProductQID + '-' + TaxQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + TaxQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + TaxQID + '-TaxQID_DescriptionField">' + TaxQID_Description + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + TaxQID + '" onclick="Product_Taxes_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + TaxQID + '" onclick="Product_Taxes_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProduct_Tax').append(rowdetails);

}

//View
function Product_Taxes_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ProductQID = Argus[0];
    let TaxQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ProductQID);//ProductQID
    argument.push(TaxQID);//TaxQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Taxes.asmx/iWrm_Product_Taxes_Sp_Qry";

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
                    ViewProduct_Tax(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteProduct_Tax(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Tax", "before");
            }
        });
}

function ViewProduct_Tax(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    let ProductQID = row["ProductQID"];
    let TaxQID = row["TaxQID"];
    let IsPercentage = row["IsPercentage"];
    let Percentage = row["Percentage"];
    let Value = row["Value"];
    let iAccountQID = row["iAccountQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let TaxQID_Description = row["TaxQID_Description"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
       
    $('#inputhiddenProductName').val(ProductQID_Name);
    $('#inputhiddenTaxDescription').val(TaxQID_Description);

    //basictab  
    if (IsPercentage === true || IsPercentage === 'True')
        $("#checkboxIsPercentage").prop("checked", true);
    else
        $("#checkboxIsPercentage").prop("checked", false);

    jQuery('#inputPercentage').val(Percentage);
    jQuery('#inputValue').val(Value);
       
   
    //systemtab
    jQuery('#labelTaxQID').text(TaxQID);
    jQuery('#labelProductQID').text(ProductQID);
    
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
        AlertDissmissalText(msg, cls, "#divProduct_Tax", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let ProductQID = row["ProductQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let TaxQID = row["TaxQID"];
    let TaxQID_Description = row["TaxQID_Description"];
            
           let productoption = '<optgroup id="optgroupSelectedproductoptions" label="Selected Product">\n';
            productoption += '<option value="' + ProductQID + '">' + ProductQID_Name + '</option>\n';
            productoption += '</optgroup>';
              jQuery('#SelectProduct').prepend(productoption);
            jQuery('#SelectProduct').val(ProductQID);
            $("#SelectProduct").select2().on('select2:select', function (evt) {
              $(this).attr("title", $(this).val());
            });


            let taxoption = '<optgroup id="optgroupSelectedtaxoptions" label="Selected Tax">\n';
            taxoption += '<option value="' + TaxQID + '">' + TaxQID_Description + '</option>\n';
            taxoption += '</optgroup>';
            jQuery('#SelectTax').prepend(taxoption);
           jQuery('#SelectTax').val(TaxQID);
            $("#SelectTax").select2().on('select2:select', function (evt) {
               $(this).attr("title", $(this).val());
            });



}

//Clear
function clearForm() {
    $("#checkboxIsPercentage").prop("checked", false);
    jQuery('#inputPercentage').val('');
    jQuery('#inputValue').val('');

    jQuery('#SelectProduct').val('');
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedproductoptions").remove();
    
    jQuery('#SelectTax').val('');
    $("#SelectTax").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedtaxoptions").remove();
    $("#optgrouptaxoptions").remove();

    
    $('#inputhiddenProduct_Tax').val('');
}

//init
function InitProduct_Tax() {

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
                Product_Taxes_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

