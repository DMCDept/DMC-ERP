function SelectProductCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadProduct').removeClass('d-none');

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(''); //iQID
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
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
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
                initProductsCommands(response.d);
                jQuery('#loadProduct').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProductQID", "after");
            }
        });


}

function initProductsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectProductQID", "after");
        return;
    }
    let productoption = '<optgroup id="optgroupproductoptions" label="Product List">\n';

    if (rows.iData.length === 0) {
        productoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let IUID = row["iUID"];
        let iQID = row["iQID"];
        let ProductName = row["Name"];
        productoption += '<option value="' + iQID + '">' + IUID + ' - ' + ProductName + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#SelectProductQID').append(productoption);
}

function SelectUnitTypesCommands() {
    $.ajax(
    {
        type: 'GET',
        dataType: 'json',
        contentType: "application/json; charset=utf-8",
        url: '/iForms/ETA/Scripts/UnitTypes.json',
        async: false,
        success: function (data) {
            let datastr = JSON.stringify(data);
            initUnitTypes(datastr);
        },
        error: function () {
        }
    });
}

function initUnitTypes(result) {
    let rows = jQuery.parseJSON(result);
    let UnitTypesoptions = '<optgroup id="optgroupUnitTypesoptions" label="Unit Types List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let code = row["code"];
        let desc_en = row["desc_en"];
        UnitTypesoptions += '<option value="' + code + '">' + desc_en + '</option>\n';
    }
    UnitTypesoptions += '</optgroup>';
    jQuery('#SelectUnitType').append(UnitTypesoptions);

}

function SelectTaxableTypesCodesCommands() {
    $.ajax(
        {
            type: 'GET',
            dataType: 'json',
            contentType: "application/json; charset=utf-8",
            url: '/iForms/ETA/Scripts/TaxTypes.json',
            async: false,
            success: function (data) {
                let datastr = JSON.stringify(data);
                initTaxableTypesCodes(datastr);
            },
            error: function () {
            }
        });
}

function initTaxableTypesCodes(result) {
    let rows = jQuery.parseJSON(result);
    let TaxableTypesCodeOption = '<optgroup id="optgroupTaxableTypesCodeOptions" label="Taxable Types List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let Code = row["Code"];
        let Desc_en = row["Desc_en"];
        let Desc_ar = row["Desc_ar"];
        TaxableTypesCodeOption += '<option value="' + Code + '">' + Desc_ar + '</option>\n';
    }
    TaxableTypesCodeOption += '</optgroup>';
    jQuery('#SelectTaxableTypes').append(TaxableTypesCodeOption);

}

function SelectTaxSubtypesCodesCommands() {
    $.ajax(
        {
            type: 'GET',
            dataType: 'json',
            contentType: "application/json; charset=utf-8",
            url: '/iForms/ETA/Scripts/TaxSubtypes.json',
            async: false,
            success: function (data) {
                let datastr = JSON.stringify(data);
                initTaxSubtypesCodes(datastr);
            },
            error: function () {
            }
        });
}

function initTaxSubtypesCodes(result) {
    let rows = jQuery.parseJSON(result);
    let TaxSubtypesCodesoption = '<optgroup id="optgroupTaxSubtypesCodesoptions" label="Tax Subtype List">\n';

    for (z = 0; z < rows.length; ++z) {
        let row = rows[z];
        let Code = row["Code"];
        let Desc_ar = row["Desc_ar"];
        let Desc_en = row["Desc_en"];
        let TaxtypeReference = row["TaxtypeReference"];
        TaxSubtypesCodesoption += '<option value="' + Code + '">' + TaxtypeReference + ' - ' + Desc_ar + '</option>\n';
    }
    TaxSubtypesCodesoption += '</optgroup>';
    jQuery('#SelectTaxSubtypes').append(TaxSubtypesCodesoption);

}