using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for Transaction_Product_Extra_Costs
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Product_Extra_Costs : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Product_Extra_Costs()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = transaction_product.GetOrigin(WarehouseQID, TransactionQID, SID, iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? iAccountQID = null;
            if (Data[3].Length != 0)
                iAccountQID = new Guid(Data[3]);


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                transaction_product.GetView(WarehouseQID, TransactionQID, SID, iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_product.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_product.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_product.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Product_Extra_Costs_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[3].Length != 0)
                Top = Data[3];

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];


            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];


            System.String Order = null;
            if (Data[6].Length != 0)
                Order = Data[6];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);


            #region Transaction_Product_Extra_Costs
            try
            {               

                #region iWrm_Transaction_Product_Extra_Costs_Sp_Qry  
                transaction_product.iWrm_Transaction_Product_Extra_Costs_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             TransactionQID,
             SID,           
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_product.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_product.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("CustomPct") ||
                        dc.ColumnName == "Custom" ||
                        dc.ColumnName.Contains("TransactionPct") ||
                        dc.ColumnName.Contains("ClearanceShipping") || 
                        dc.ColumnName.Contains("ClearanceInsurance") || 
                        dc.ColumnName.Contains("ClearanceQC") ||
                        dc.ColumnName.Contains("ClearanceFreight") ||
                        dc.ColumnName.Contains("ClearanceValue") ||
                        dc.ColumnName.Contains("Value") || 
                        dc.ColumnName.Contains("VerificationFees") ||
                        dc.ColumnName.Contains("Expenses") ||
                        dc.ColumnName.Contains("OtherValues") ||
                        dc.ColumnName.Contains("ProductExpenses") ||
                        dc.ColumnName.Contains("ProductFees") ||
                        dc.ColumnName.Contains("ProductOtherValues") ||
                        dc.ColumnName.Contains("TaxWithHolding") ||
                        dc.ColumnName.Contains("TaxVAT") ||
                        dc.ColumnName.Contains("ExtraCost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 3;
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("TotalQuantity"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 0;
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Transaction_Product_Extra_Costs_Sp_Qry  
                TotalRecordsNo = transaction_product.iWrm_Transaction_Product_Extra_Costs_Fn_Count(WarehouseQID, TransactionQID, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Product_Extra_Costs_Sp_Qry_Count  
                transaction_product.iWrm_Transaction_Product_Extra_Costs_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                    TransactionQID,
                                    SID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (WarehouseQID != null && TransactionQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Transaction_Product_Extra_Costs]", WarehouseQID, TransactionQID, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Product_Extra_Costs_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.Decimal? TotalQuantity = null;
            if (Data[3] != null && Data[3].Length != 0)
                TotalQuantity = Convert.ToDecimal(Data[3]);

            System.String HSCode = null;
            if (Data[4] != null && Data[4].Length != 0)
                HSCode = Data[4];

            System.Decimal? CustomPct = null;
            if (Data[5] != null && Data[5].Length != 0)
                CustomPct = Convert.ToDecimal(Data[5]);

            System.Decimal? TransactionPct = null;
            if (Data[6] != null && Data[6].Length != 0)
                TransactionPct = Convert.ToDecimal(Data[6]);

            System.Guid? ClearanceCurrencyQID = null;
            if (Data[7].Length != 0)
                ClearanceCurrencyQID = new Guid(Data[7]);

            System.Decimal? ClearanceShipping = null;
            if (Data[8] != null && Data[8].Length != 0)
                ClearanceShipping = Convert.ToDecimal(Data[8]);

            System.Decimal? ClearanceInsurance = null;
            if (Data[9] != null && Data[9].Length != 0)
                ClearanceInsurance = Convert.ToDecimal(Data[9]);

            System.Decimal? ClearanceQC = null;
            if (Data[10] != null && Data[10].Length != 0)
                ClearanceQC = Convert.ToDecimal(Data[10]);

            System.Decimal? ClearanceFreight = null;
            if (Data[11] != null && Data[11].Length != 0)
                ClearanceFreight = Convert.ToDecimal(Data[11]);

            System.Decimal? ClearanceValue = null;
            if (Data[12] != null && Data[12].Length != 0)
                ClearanceValue = Convert.ToDecimal(Data[12]);

            System.Decimal? Value = null;
            if (Data[13] != null && Data[13].Length != 0)
                Value = Convert.ToDecimal(Data[13]);

            System.Decimal? ForeignValue = null;
            if (Data[14] != null && Data[14].Length != 0)
                ForeignValue = Convert.ToDecimal(Data[14]);

            System.Decimal? Custom = null;
            if (Data[15] != null && Data[15].Length != 0)
                Custom = Convert.ToDecimal(Data[15]);

            System.Decimal? VerificationFees = null;
            if (Data[16] != null && Data[16].Length != 0)
                VerificationFees = Convert.ToDecimal(Data[16]);

            System.Decimal? Expenses = null;
            if (Data[17] != null && Data[17].Length != 0)
                Expenses = Convert.ToDecimal(Data[17]);

            System.Decimal? OtherValues = null;
            if (Data[18] != null && Data[18].Length != 0)
                OtherValues = Convert.ToDecimal(Data[18]);

            System.Decimal? ProductExpenses = null;
            if (Data[19] != null && Data[19].Length != 0)
                ProductExpenses = Convert.ToDecimal(Data[19]);

            System.Decimal? ProductFees = null;
            if (Data[20] != null && Data[20].Length != 0)
                ProductFees = Convert.ToDecimal(Data[20]);

            System.Decimal? ProductOtherValues = null;
            if (Data[21] != null && Data[21].Length != 0)
                ProductOtherValues = Convert.ToDecimal(Data[21]);

            System.Decimal? ExtraCost = null;
            if (Data[22] != null && Data[22].Length != 0)
                ExtraCost = Convert.ToDecimal(Data[22]);

            System.String Notes = null;
            if (Data[23] != null && Data[23].Length != 0)
                Notes = Data[23];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Transaction-Extra-Costs";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);


            try
            {

                #region iWrm_Transaction_Product_Extra_Costs_Sp_Ins
                transaction_product.iWrm_Transaction_Product_Extra_Costs_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                    WarehouseQID,
                   TransactionQID,
                   SID, 
                   TotalQuantity,
                   HSCode,
                   CustomPct,
                   TransactionPct,
                   ClearanceCurrencyQID,
                   ClearanceShipping,
                   ClearanceInsurance,
                   ClearanceQC,
                   ClearanceFreight,
                   ClearanceValue,
                   Value,
                   ForeignValue,
                   Custom,
                   VerificationFees,
                   Expenses,
                   OtherValues,
                   ProductExpenses,
                   ProductFees,
                   ProductOtherValues,
                   ExtraCost,
                   Notes,                 
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                if (iMessage == null)
                    iMessageText = "Number of effected rows is " + transaction_product.Rows.Count.ToString();
                else
                {
                    result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"\n}";

                    return result;

                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransaction_Product_Extra_Costs(WarehouseQID, TransactionQID, SID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Product_Extra_Costs_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? WarehouseQIDOld = null;
            if (Data[1].Length != 0)
                WarehouseQIDOld = new Guid(Data[1]);

            System.Guid? TransactionQID = null;
            if (Data[2].Length != 0)
                TransactionQID = new Guid(Data[2]);

            System.Guid? TransactionQIDOLD = null;
            if (Data[3].Length != 0)
                TransactionQIDOLD = new Guid(Data[3]);

            System.Int16? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Int16? SIDOLD = null;
            if (Data[5].Length != 0)
                SIDOLD = Convert.ToInt16(Data[5]);

            System.Decimal? TotalQuantity = null;
            if (Data[6] != null && Data[6].Length != 0)
                TotalQuantity = Convert.ToDecimal(Data[6]);

            System.String HSCode = null;
            if (Data[7] != null && Data[7].Length != 0)
                HSCode = Data[7];

            System.Decimal? CustomPct = null;
            if (Data[8] != null && Data[8].Length != 0)
                CustomPct = Convert.ToDecimal(Data[8]);

            System.Decimal? TransactionPct = null;
            if (Data[9] != null && Data[9].Length != 0)
                TransactionPct = Convert.ToDecimal(Data[9]);

            System.Guid? ClearanceCurrencyQID = null;
            if (Data[10].Length != 0)
                ClearanceCurrencyQID = new Guid(Data[10]);

            System.Decimal? ClearanceShipping = null;
            if (Data[11] != null && Data[11].Length != 0)
                ClearanceShipping = Convert.ToDecimal(Data[11]);

            System.Decimal? ClearanceInsurance = null;
            if (Data[12] != null && Data[12].Length != 0)
                ClearanceInsurance = Convert.ToDecimal(Data[12]);

            System.Decimal? ClearanceQC = null;
            if (Data[13] != null && Data[13].Length != 0)
                ClearanceQC = Convert.ToDecimal(Data[13]);

            System.Decimal? ClearanceFreight = null;
            if (Data[14] != null && Data[14].Length != 0)
                ClearanceFreight = Convert.ToDecimal(Data[14]);

            System.Decimal? ClearanceValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                ClearanceValue = Convert.ToDecimal(Data[15]);

            System.Decimal? trValue = null;
            if (Data[16] != null && Data[16].Length != 0)
                trValue = Convert.ToDecimal(Data[16]);

            System.Decimal? VendorValue = null;
            if (Data[17] != null && Data[17].Length != 0)
                VendorValue = Convert.ToDecimal(Data[17]);

            System.Decimal? CustomeValue = null;
            if (Data[18] != null && Data[18].Length != 0)
                CustomeValue = Convert.ToDecimal(Data[18]);

            System.Decimal? ForeignValue = null;
            if (Data[19] != null && Data[19].Length != 0)
                ForeignValue = Convert.ToDecimal(Data[19]);

            System.Decimal? trCustom = null;
            if (Data[20] != null && Data[20].Length != 0)
                trCustom = Convert.ToDecimal(Data[20]);

            System.Decimal? VerificationFees = null;
            if (Data[21] != null && Data[21].Length != 0)
                VerificationFees = Convert.ToDecimal(Data[21]);

            System.Decimal? Expenses = null;
            if (Data[22] != null && Data[22].Length != 0)
                Expenses = Convert.ToDecimal(Data[22]);

            System.Decimal? OtherValues = null;
            if (Data[23] != null && Data[23].Length != 0)
                OtherValues = Convert.ToDecimal(Data[23]);

            System.Decimal? ProductExpenses = null;
            if (Data[24] != null && Data[24].Length != 0)
                ProductExpenses = Convert.ToDecimal(Data[24]);

            System.Decimal? ProductFees = null;
            if (Data[25] != null && Data[25].Length != 0)
                ProductFees = Convert.ToDecimal(Data[25]);

            System.Decimal? ProductOtherValues = null;
            if (Data[26] != null && Data[26].Length != 0)
                ProductOtherValues = Convert.ToDecimal(Data[26]);

            System.Decimal? ExtraCost = null;
            if (Data[27] != null && Data[27].Length != 0)
                ExtraCost = Convert.ToDecimal(Data[27]);

            System.String Notes = null;
            if (Data[28] != null && Data[28].Length != 0)
                Notes = Data[28];

            System.Decimal? TaxVAT = null;
            if (Data[29] != null && Data[29].Length != 0)
                TaxVAT = Convert.ToDecimal(Data[29]);

            System.Decimal? TaxWithHolding = null;
            if (Data[30] != null && Data[30].Length != 0)
                TaxWithHolding = Convert.ToDecimal(Data[30]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Transaction-Extra-Costs";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);


            try
            {
                #region iWrm_Transaction_Product_Extra_Costs_Sp_Upd
                transaction_product.iWrm_Transaction_Product_Extra_Costs_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   WarehouseQIDOld,
                    TransactionQID,
                    TransactionQIDOLD,
                   SID,
                    SIDOLD,
                    TotalQuantity,
                   HSCode,
                   CustomPct,
                   TransactionPct,
                   ClearanceCurrencyQID,
                   ClearanceShipping,
                   ClearanceInsurance,
                   ClearanceQC,
                   ClearanceFreight,
                   ClearanceValue,
                   trValue,
                   VendorValue,
                   CustomeValue,
                   ForeignValue,
                   trCustom,
                   VerificationFees,
                   Expenses,
                   OtherValues,
                   ProductExpenses,
                   ProductFees,
                   ProductOtherValues,
                   ExtraCost,
                   Notes,
                   TaxVAT,
                   TaxWithHolding,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_product.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransaction_Product_Extra_Costs(WarehouseQID, TransactionQID, SID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_Product_Extra_Costs_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? WarehouseQID = null;
            if (Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);


            try
            {
                transaction_product.iWrm_Transaction_Product_Extra_Costs_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 WarehouseQID,
                                 TransactionQID,
                                 SID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            //iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Transaction_product]", WarehouseQID, iQID, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }


        string GetTransaction_Product_Extra_Costs(System.Guid? WarehouseQID, System.Guid? TransactionQID, System.Int16? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Transaction_Product_Extra_Costs transaction_product = new iCore.Wrm.iWrm_Transaction_Product_Extra_Costs(Hallmark);
            #region GetTransaction_Product_Extra_Costs
            transaction_product.iWrm_Transaction_Product_Extra_Costs_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             TransactionQID,
             SID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_product.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_product.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName.Contains("CustomPct") ||
                        dc.ColumnName == "Custom" ||
                        dc.ColumnName.Contains("TransactionPct") ||
                        dc.ColumnName.Contains("ClearanceShipping") ||
                        dc.ColumnName.Contains("ClearanceInsurance") ||
                        dc.ColumnName.Contains("ClearanceQC") ||
                        dc.ColumnName.Contains("ClearanceFreight") ||
                        dc.ColumnName.Contains("ClearanceValue") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("VendorValue") ||
                        dc.ColumnName.Contains("VerificationFees") ||
                        dc.ColumnName.Contains("Expenses") ||
                        dc.ColumnName.Contains("OtherValues") ||
                        dc.ColumnName.Contains("ProductExpenses") ||
                        dc.ColumnName.Contains("ProductFees") ||
                        dc.ColumnName.Contains("ProductOtherValues") ||
                        dc.ColumnName.Contains("TaxVAT") ||
                        dc.ColumnName.Contains("TaxWithHolding") ||
                        dc.ColumnName.Contains("ExtraCost"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 3;
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "SID": result = true; break;
                case "TotalQuantity": result = true; break;
                case "HSCode": result = true; break;
                case "CustomPct": result = true; break;
                case "TransactionPct": result = true; break;
                case "ClearanceCurrencyQID": result = true; break;
                case "ClearanceShipping": result = true; break;
                case "ClearanceInsurance": result = true; break;
                case "ClearanceQC": result = true; break;
                case "ClearanceFreight": result = true; break;
                case "ClearanceValue": result = true; break;
                case "Value": result = true; break;
                case "VendorValue": result = true; break;
                case "CustomeValue": result = true; break;
                case "ForeignValue": result = true; break;
                case "Custom": result = true; break;
                case "VerificationFees": result = true; break;
                case "Expenses": result = true; break;
                case "OtherValues": result = true; break;
                case "ProductExpenses": result = true; break;
                case "ProductFees": result = true; break;
                case "ProductOtherValues": result = true; break;
                case "ExtraCost": result = true; break;
                case "TaxVAT": result = true; break;
                case "TaxWithHolding": result = true; break;
                //case "Notes": result = true; break;
                //case "iAccountQID": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                //case "iLangHSCode": result = true; break;
                //case "iLangNotes": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "TransactionQID_Description": result = true; break;
                case "iLangTransactionQID_Description": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "TransactionQID_Notes": result = true; break;
                case "iLangTransactionQID_Notes": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "BatID": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "ExpID": result = true; break;
                case "iLangBatchSID_Notes": result = true; break;
                case "BatchLot": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "BatP_ID": result = true; break;
                case "BatchQID_iUID": result = true; break;
                case "BatchQID_iVID": result = true; break;
                case "ImpactQID": result = true; break;
                case "TransactionQID_iUID": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }


    }
}
