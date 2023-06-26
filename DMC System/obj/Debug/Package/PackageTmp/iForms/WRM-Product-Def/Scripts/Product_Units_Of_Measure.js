jQuery(window).ready(
    function () {
        InitProduct_Units_Of_Measure();
    }
);

//Save
function Product_Units_Of_Measure_Save() {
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
    let UomQID = '';
    let event = '';

    if ($('#inputhiddenProduct_Units_Of_Measure').val() === '') {
        argument.push(ProductQID);//ProductQID   0
        UomQID = jQuery('#SelectUnits_Of_Measure').val();
        argument.push(UomQID);//UomQID   1
        event = 'Insert';
    }
    else {
        argument.push(ProductQID);//ProductQID  0
        argument.push(ProductQID);//ProductQIDOld 1
        UomQID = $('#inputhiddenProduct_Units_Of_Measure').val();
        argument.push(UomQID);//UomQID  2
        argument.push(UomQID);//UomQIDOld 3
        event = 'Update';
    }
    getProductName(ProductQID);
    getUomName(UomQID);
       
    let Quantity = jQuery('#inputQuantity').val();
    argument.push(Quantity);//Quantity    4

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if ($('#inputhiddenProduct_Units_Of_Measure').val() === '') {
        srv = "/iServices/Core/Wrm/Product_Units_Of_Measure.asmx/iWrm_Product_Units_Of_Measure_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Product_Units_Of_Measure.asmx/iWrm_Product_Units_Of_Measure_Sp_Upd";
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
                if ($('#inputhiddenProduct_Units_Of_Measure').val() === '') ShowNewProduct_Units_Of_Measure(response.d);
                else UpdateProduct_Units_Of_MeasureRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Product Units Of Measure Saved Successfully!', "Success", "#divProduct_Units_Of_Measure", "before");
                else AlertDissmissalText('Product Units Of Measure Updated Successfully!', "Success", "#divProduct_Units_Of_Measure", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Units_Of_Measure", "before");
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
                AlertDissmissalText(err, "Danger", "#divProduct_Units_Of_Measure", "before");
            }
        });
}

function initProductName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["iQID"];
    var ProductQID_Name = row["Name"];

    $('#inputhiddenProductName').val(ProductQID_Name); 
} 

function getUomName(UomQID) {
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
    argument.push(UomQID);//iQID  
    argument.push('');//iAccountQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Units_Of_Measure.asmx/iWrm_Units_Of_Measure_Sp_Qry";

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
                initUomName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Units_Of_Measure", "before");
            }
        });


}

function initUomName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var UomQID = row["iQID"];
    var UomQID_Name = row["Name"];

    $('#inputhiddenUomName').val(UomQID_Name);
}

function ShowNewProduct_Units_Of_Measure(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let ProductQID = row["ProductQID"];
        let UomQID = row["UomQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let UomQID_Name = row["UomQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ProductQID + '-' + UomQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + UomQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + UomQID + '-UomQID_NameField">' + UomQID_Name + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + UomQID + '" onclick="Product_Units_Of_Measure_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + UomQID + '" onclick="Product_Units_Of_Measure_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyProduct_Units_Of_Measure').prepend(newrowdetails);

}

function UpdateProduct_Units_Of_MeasureRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var ProductQID = row[0];
    var UomQID = row[2];
    
    $('#inputhiddenProduct').val(ProductQID);
    $('#inputhiddenProduct_Units_Of_Measure').val(UomQID);
    var UpdRow = jQuery('#' + ProductQID + '-' + UomQID + '-tr');

    var ProductQID_Name = $('#inputhiddenProductName').val();
    var UomQID_Name = $('#inputhiddenUomName').val();
    

    UpdRow.find('#' + ProductQID + '-' + UomQID + '-ProductQID_NameField').text(ProductQID_Name);
    UpdRow.find('#' + ProductQID + '-' + UomQID + '-UomQID_NameField').text(UomQID_Name);
}

//Delete
function Product_Units_Of_Measure_Delete() {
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
    let UomQID = $('#inputhiddenProduct_Units_Of_Measure').val();


    argument.push(ProductQID);//ProductQID 
    argument.push(UomQID);//UomQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Product_Units_Of_Measure.asmx/iWrm_Product_Units_Of_Measure_Sp_Del";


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
                $('#inputhiddenProduct_Units_Of_Measure').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product Units Of Measure, it is Already Used!', "Danger", "#divProduct_Units_Of_Measure", "before");
                else {
                    Product_Units_Of_Measure_Qry('Search');
                    AlertDissmissalText('Product Units Of Measure Deleted Successfully!', "Warning", "#divProduct_Units_Of_Measure", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Units_Of_Measure", "before");
            }
        });

}

function DeleteProduct_Units_Of_Measure(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let UomQID = row["UomQID"];
    $('#inputhiddenProduct').val(ProductQID);    
    $('#inputhiddenProduct_Units_Of_Measure').val(UomQID);

}

//Qry
function Product_Units_Of_Measure_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Product_Units_Of_MeasureLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ProductQID 
    argument.push('');//UomQID 
    argument.push('');//iAccountQID  
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Units_Of_Measure.asmx/iWrm_Product_Units_Of_Measure_Sp_Qry";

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
                ShowProduct_Units_Of_MeasureResults(response.d);
                ShowProduct_Units_Of_Measure(response.d);
                $("#Product_Units_Of_MeasureLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Units_Of_Measure", "before");
            }
        });


}

function ShowProduct_Units_Of_MeasureResults(result) {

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
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProduct_Units_Of_Measure(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProduct_Units_Of_Measure').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        let row = rows.iData[c];
        let ProductQID = row["ProductQID"];
        let UomQID = row["UomQID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let UomQID_Name = row["UomQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ProductQID + '-' + UomQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + UomQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + UomQID + '-UomQID_NameField">' + UomQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + UomQID + '" onclick="Product_Units_Of_Measure_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + UomQID + '" onclick="Product_Units_Of_Measure_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProduct_Units_Of_Measure').append(rowdetails);

}

//View
function Product_Units_Of_Measure_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ProductQID = Argus[0];
    let UomQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ProductQID);//ProductQID
    argument.push(UomQID);//UomQID  
    argument.push('');//iAccountQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Units_Of_Measure.asmx/iWrm_Product_Units_Of_Measure_Sp_Qry";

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
                    ViewProduct_Units_Of_Measure(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteProduct_Units_Of_Measure(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Units_Of_Measure", "before");
            }
        });
}

function ViewProduct_Units_Of_Measure(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    let ProductQID = row["ProductQID"];
    let UomQID = row["UomQID"];
    let Quantity = row["Quantity"];
    let iAccountQID = row["iAccountQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let UomQID_Name = row["UomQID_Name"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
       
    $('#inputhiddenProduct_Units_Of_Measure').val(UomQID);
    $('#inputhiddenProductName').val(ProductQID_Name);
    $('#inputhiddenUomName').val(UomQID_Name);

    //basictab     
    jQuery('#inputQuantity').val(Quantity);
       
   
    //systemtab
    jQuery('#labelUomQID').text(UomQID);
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
        AlertDissmissalText(msg, cls, "#divProduct_Units_Of_Measure", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let ProductQID = row["ProductQID"];
    let ProductQID_Name = row["ProductQID_Name"];
    let UomQID = row["UomQID"];
    let UomQID_Name = row["UomQID_Name"];
            
           let productoption = '<optgroup id="optgroupSelectedproductoptions" label="Selected Product">\n';
            productoption += '<option value="' + ProductQID + '">' + ProductQID_Name + '</option>\n';
            productoption += '</optgroup>';
              jQuery('#SelectProduct').prepend(productoption);
            jQuery('#SelectProduct').val(ProductQID);
            $("#SelectProduct").select2().on('select2:select', function (evt) {
              $(this).attr("title", $(this).val());
            });


            let uomoption = '<optgroup id="optgroupSelecteduomoptions" label="Selected Units_Of_Measure">\n';
            uomoption += '<option value="' + UomQID + '">' + UomQID_Name + '</option>\n';
            uomoption += '</optgroup>';
            jQuery('#SelectUnits_Of_Measure').prepend(uomoption);
           jQuery('#SelectUnits_Of_Measure').val(UomQID);
            $("#SelectUnits_Of_Measure").select2().on('select2:select', function (evt) {
               $(this).attr("title", $(this).val());
            });



}

//Clear
function clearForm() {
    jQuery('#inputQuantity').val('');

    jQuery('#SelectProduct').val('');
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedproductoptions").remove();
    
    jQuery('#SelectUnits_Of_Measure').val('');
    $("#SelectUnits_Of_Measure").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelecteduomoptions").remove();
    $("#optgroupuomoptions").remove();

    
    $('#inputhiddenProduct_Units_Of_Measure').val('');
}

//init
function InitProduct_Units_Of_Measure() {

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
                Product_Units_Of_Measure_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

