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
    /// Summary description for Transactions
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transactions : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transactions()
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[1].Length != 0)
                RepQID = new Guid(Data[1]);

            System.Guid? GranteeQID = null;
            if (Data[2].Length != 0)
                GranteeQID = new Guid(Data[2]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[3].Length != 0)
                ImpactWarehouseQID = new Guid(Data[3]);

            System.Guid? ImpactQID = null;
            if (Data[4].Length != 0)
                ImpactQID = new Guid(Data[4]);

            System.Guid? BatchQID = null;
            if (Data[5].Length != 0)
                BatchQID = new Guid(Data[5]);

            System.Guid? KeeperQID = null;
            if (Data[6].Length != 0)
                KeeperQID = new Guid(Data[6]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[7].Length != 0)
                ConfirmKeeperQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = transactions.GetOrigin(WarehouseQID,
                                                    iQID,
                                                    RepQID,
                                                    GranteeQID,
                                                    ImpactWarehouseQID,
                                                    ImpactQID,
                                                    BatchQID,
                                                    KeeperQID,
                                                    ConfirmKeeperQID,
                                                    iAccountQID);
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[1].Length != 0)
                RepQID = new Guid(Data[1]);

            System.Guid? GranteeQID = null;
            if (Data[2].Length != 0)
                GranteeQID = new Guid(Data[2]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[3].Length != 0)
                ImpactWarehouseQID = new Guid(Data[3]);

            System.Guid? ImpactQID = null;
            if (Data[4].Length != 0)
                ImpactQID = new Guid(Data[4]);

            System.Guid? BatchQID = null;
            if (Data[5].Length != 0)
                BatchQID = new Guid(Data[5]);

            System.Guid? KeeperQID = null;
            if (Data[6].Length != 0)
                KeeperQID = new Guid(Data[6]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[7].Length != 0)
                ConfirmKeeperQID = new Guid(Data[7]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);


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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                transactions.GetView(WarehouseQID,
                    iQID,
                    RepQID,
                    GranteeQID,
                    ImpactWarehouseQID,
                    ImpactQID,
                    BatchQID,
                    KeeperQID,
                    ConfirmKeeperQID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
        public string iWrm_Transactions_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[4].Length != 0)
                ImpactWarehouseQID = new Guid(Data[4]);

            System.Guid? ImpactQID = null;
            if (Data[5].Length != 0)
                ImpactQID = new Guid(Data[5]);

            System.Guid? BatchQID = null;
            if (Data[6].Length != 0)
                BatchQID = new Guid(Data[6]);


            System.Guid? KeeperQID = null;
            bool IsAllKeeper = Data[7] == "all";
            if (Data[7].Length != 0 && !IsAllKeeper)
                KeeperQID = new Guid(Data[7]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[8].Length != 0)
                ConfirmKeeperQID = new Guid(Data[8]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];

            System.Guid? CurrentKeeperQID = null;
            if (Data[13].Length != 0)
                CurrentKeeperQID = new Guid(Data[13]);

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            #region Transactions
            try
            {
                //if (Where != "")
                if (Where != null)
                {
                    Where += " AND ";
                    Where += "[IsDeleted] = 0";
                    //                    "[WarehouseQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [KeeperQID] = '" +
                    //                    CurrentKeeperQID.ToString() + "' AND [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate] AND [iAccountQID] = '" +
                    //                    iAccountQID.ToString() + "' )";
                }
                else
                    Where += "[IsDeleted] = 0";
                                    //"[WarehouseQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [KeeperQID] = '" +
                                    //CurrentKeeperQID.ToString() + "' AND [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate] AND [iAccountQID] = '" +
                                    //iAccountQID.ToString() + "' )";


               // if (IsAllKeeper)
               //     Where += " OR [KeeperQID] IS NOT NULL";
               //-- Where = "[IsDeleted] = 0";

            #region iWrm_Transactions_Sp_Qry  
            transactions.iWrm_Transactions_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             iQID,
             RepQID,
             GranteeQID,
             ImpactWarehouseQID,
             ImpactQID,
             BatchQID,
             KeeperQID,
             ConfirmKeeperQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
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
                #region iWrm_Transactions_Sp_Qry  
                TotalRecordsNo = transactions.iWrm_Transactions_Fn_Count(WarehouseQID, null);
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
                #region iWrm_Transactions_Sp_Qry_Count  
                transactions.iWrm_Transactions_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                     iQID,
                                     RepQID,
                                     GranteeQID,
                                     ImpactWarehouseQID,
                                     ImpactQID,
                                     BatchQID,
                                     KeeperQID,ConfirmKeeperQID,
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
            if (WarehouseQID!= null && iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Transactions]", WarehouseQID, iQID, null, null, null,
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

            if (WarehouseQID == null && iQID == null)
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
        public string iWrm_Transactions_Sp_Qry_Extra_Costs(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[4].Length != 0)
                ImpactWarehouseQID = new Guid(Data[4]);

            System.Guid? ImpactQID = null;
            if (Data[5].Length != 0)
                ImpactQID = new Guid(Data[5]);

            System.Guid? BatchQID = null;
            if (Data[6].Length != 0)
                BatchQID = new Guid(Data[6]);

            System.Guid? KeeperQID = null;
            if (Data[7].Length != 0)
                KeeperQID = new Guid(Data[7]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[8].Length != 0)
                ConfirmKeeperQID = new Guid(Data[8]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];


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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            #region Transactions
            try
            {
                #region iWrm_Transactions_Sp_Qry  
                transactions.iWrm_Transactions_Sp_Qry_Extra_Costs(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             iQID,
             RepQID,
             GranteeQID,
             ImpactWarehouseQID,
             ImpactQID,
             BatchQID,
             KeeperQID,
             ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd");
                    }
                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);


            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transactions_Sp_Qry_Filter(string[] Credential, string[] Data)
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
            if (Data[0] != null && Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[4].Length != 0)
                ImpactWarehouseQID = new Guid(Data[4]);

            System.Guid? ImpactQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                ImpactQID = new Guid(Data[5]);

            System.Guid? BatchQID = null;
            if (Data[6].Length != 0)
                BatchQID = new Guid(Data[6]);

            System.Guid? KeeperQID = null;
            bool IsAllKeeper = Data[7] == "all";
            if (Data[7].Length != 0 && !IsAllKeeper)
                KeeperQID = new Guid(Data[7]);

            //System.Guid? KeeperQID = null;
            //if (Data[7].Length != 0)
            //    KeeperQID = new Guid(Data[7]);


            System.Guid? ConfirmKeeperQID = null;
            if (Data[8].Length != 0)
                ConfirmKeeperQID = new Guid(Data[8]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];

             
            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];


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



            System.Guid? CurrentKeeperQID = null;
            if (Data[13].Length != 0)
                CurrentKeeperQID = new Guid(Data[13]);

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            #region Transactions
            try
            {               
                //if (Where != "")
                if (Where != null)
                {
                    Where += " AND ";
                    Where += "[IsDeleted] = 0 AND " +
                                        "[WarehouseQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [KeeperQID] = '" +
                                        CurrentKeeperQID.ToString() + "' AND [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate] AND [iAccountQID] = '" +
                                        iAccountQID.ToString() + "' )";
                }
                else
                    Where += "[IsDeleted] = 0 AND " +
                                    "[WarehouseQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [KeeperQID] = '" +
                                    CurrentKeeperQID.ToString() + "' AND [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate] AND [iAccountQID] = '" +
                                    iAccountQID.ToString() + "' )";

           
                if (IsAllKeeper)
                    Where += " OR [KeeperQID] IS NOT NULL";


                #region iWrm_Transactions_Sp_Qry  
                transactions.iWrm_Transactions_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             iQID,
             RepQID,
             GranteeQID,
             ImpactWarehouseQID,
             ImpactQID,
             BatchQID,
             KeeperQID,
             ConfirmKeeperQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
                {
                    if (!AcceptQry(dc.ColumnName))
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
                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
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
                #region iCnt_Contacts_Sp_Qry  
                TotalRecordsNo = transactions.iWrm_Transactions_Fn_Count(WarehouseQID, null);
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
                #region iWrm_Transactions_Sp_Qry_Count  
                transactions.iWrm_Transactions_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                     iQID,
                                     RepQID,
                                     GranteeQID,
                                     ImpactWarehouseQID,
                                     ImpactQID,
                                     BatchQID,
                                     KeeperQID, ConfirmKeeperQID,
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            //result += "\"iDataKeepers\":";
            //result += Js.Serialize(keepersrows);
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"iDataLang\":";
            result += Js.Serialize(langsrows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transactions_Sp_Qry_Closed (string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? RepQID = null;
            if (Data[2].Length != 0)
                RepQID = new Guid(Data[2]);

            System.Guid? GranteeQID = null;
            if (Data[3].Length != 0)
                GranteeQID = new Guid(Data[3]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[4].Length != 0)
                ImpactWarehouseQID = new Guid(Data[4]);

            System.Guid? ImpactQID = null;
            if (Data[5].Length != 0)
                ImpactQID = new Guid(Data[5]);

            System.Guid? BatchQID = null;
            if (Data[6].Length != 0)
                BatchQID = new Guid(Data[6]);

            System.Guid? KeeperQID = null;
            bool IsAllKeeper = Data[7] == "all";
            if (Data[7].Length != 0 && !IsAllKeeper)
                KeeperQID = new Guid(Data[7]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[8].Length != 0)
                ConfirmKeeperQID = new Guid(Data[8]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];

            //System.Guid? CurrentKeeperQID = null;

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            #region Transactions
            try
            {
                if (Where != null)
                {
                    Where += " AND ";
                    Where += "[IsDeleted] = 0 ";
                    //"[WarehouseQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [KeeperQID] = '" +
                    //CurrentKeeperQID.ToString() + "' AND [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate] AND [iAccountQID] = '" +
                    //iAccountQID.ToString() + "' )";
                }
                else
                    Where += "[IsDeleted] = 0";
                                    //"[WarehouseQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [KeeperQID] = '" +
                                    //CurrentKeeperQID.ToString() + "' AND [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate] AND [iAccountQID] = '" +
                                    //iAccountQID.ToString() + "' )";


                //if (IsAllKeeper)
                //    Where += " OR [KeeperQID] IS NOT NULL";
                //Where = "[IsDeleted] = 0";

                #region iWrm_Transactions_Sp_Qry  
                transactions.iWrm_Transactions_Sp_Qry_Closed(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             iQID,
             RepQID,
             GranteeQID,
             ImpactWarehouseQID,
             ImpactQID,
             BatchQID,
             KeeperQID,
             ConfirmKeeperQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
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
                #region iWrm_Transactions_Sp_Qry  
                TotalRecordsNo = transactions.iWrm_Transactions_Fn_Count(WarehouseQID, null);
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
                #region iWrm_Transactions_Sp_Qry_Count  
                transactions.iWrm_Transactions_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     WarehouseQID,
                                     iQID,
                                     RepQID,
                                     GranteeQID,
                                     ImpactWarehouseQID,
                                     ImpactQID,
                                     BatchQID,
                                     KeeperQID, ConfirmKeeperQID,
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
            if (WarehouseQID != null && iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Transactions]", WarehouseQID, iQID, null, null, null,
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

            if (WarehouseQID == null && iQID == null)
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
        public string iWrm_Transactions_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.String Description = null;
            if (Data[3] != null && Data[3].Length != 0)
                Description = Data[3];

            System.DateTime? trDateTime = null;
            if (Data[4] != null && Data[4].Length != 0)
                trDateTime = Convert.ToDateTime(Data[4]);
            else trDateTime = DateTime.Now;

            System.DateTime? ReserveEndDateTime = null;
            if (Data[5] != null && Data[5].Length != 0)
                ReserveEndDateTime = Convert.ToDateTime(Data[5]);

            System.Guid? RepQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                RepQID = new Guid(Data[6]);

            System.Guid? GranteeQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                GranteeQID = new Guid(Data[7]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                ImpactWarehouseQID = new Guid(Data[8]);

            System.Guid? ImpactQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                ImpactQID = new Guid(Data[9]);

            System.String Impact = null;
            if (Data[10] != null && Data[10].Length != 0)
                Impact = Data[10];

            System.Boolean? ExtraCost = null;
            if (Data[11] != null && Data[11].Length != 0)
                ExtraCost = Convert.ToBoolean(Data[11]);

            System.Boolean? UnitCost = null;
            if (Data[12] != null && Data[12].Length != 0)
                UnitCost = Convert.ToBoolean(Data[12]);

            System.Boolean? ChangeDateTime = null;
            if (Data[13] != null && Data[13].Length != 0)
                ChangeDateTime = Convert.ToBoolean(Data[13]);

            System.Guid? BatchQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                BatchQID = new Guid(Data[14]);

            System.Guid? KeeperQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                KeeperQID = new Guid(Data[15]);

            System.Boolean? IsConfirmed = null;
            if (Data[16] != null && Data[16].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[16]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                ConfirmKeeperQID = new Guid(Data[17]);

            System.Boolean? IsDeleted = null;
            if (Data[18] != null && Data[18].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[18]);

            System.Boolean? IsClosed = null;
            if (Data[19] != null && Data[19].Length != 0)
                IsClosed = Convert.ToBoolean(Data[19]);

            System.String ReferenceModule = null;
            if (Data[20] != null && Data[20].Length != 0)
                ReferenceModule = Data[20];

            System.String ReferenceID = null;
            if (Data[21] != null && Data[21].Length != 0)
                ReferenceID = Data[21];

            System.DateTime? ReferenceDate = null;
            if (Data[22] != null && Data[22].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[22]);
            else ReferenceDate = DateTime.Now;

            System.Guid? SourceWarehouseQID = null;
            if (Data[23] != null && Data[23].Length != 0)
                SourceWarehouseQID = new Guid(Data[23]);

            System.Guid? SourceQID = null;
            if (Data[24] != null && Data[24].Length != 0)
                SourceQID = new Guid(Data[24]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Transactions";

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            try
            {
                
                #region iWrm_Transactions_Sp_Ins
                transactions.iWrm_Transactions_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref WarehouseQID,
                   ref iQID,
                   iUID,
                   Description,
                   trDateTime,
                   ReserveEndDateTime,RepQID,
                   GranteeQID,
                   ImpactWarehouseQID,
                   ImpactQID,
                   Impact,
                   ExtraCost,
                   UnitCost,
                   ChangeDateTime,
                   BatchQID,
                   KeeperQID,
                   IsConfirmed,
                   ConfirmKeeperQID,
                   IsDeleted,
                   IsClosed,
                   ReferenceModule,
                   ReferenceID,
                   ReferenceDate,
                   SourceWarehouseQID,
                   SourceQID,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                if(iMessage == null)
                    iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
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
            result += GetTransactions(WarehouseQID,iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transactions_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? iQIDOld = null;
            if (Data[3].Length != 0)
                iQIDOld = new Guid(Data[3]);            

            System.String iUID = null;
            if (Data[4] != null && Data[4].Length != 0)
                iUID = Data[4];

            System.String Description = null;
            if (Data[5] != null && Data[5].Length != 0)
                Description = Data[5];

            System.DateTime? trDateTime = null;
            if (Data[6] != null && Data[6].Length != 0)
                trDateTime = Convert.ToDateTime(Data[6]);
            //else trDateTime = DateTime.Now;

            System.DateTime? ReserveEndDateTime = null;
            if (Data[7] != null && Data[7].Length != 0)
                ReserveEndDateTime = Convert.ToDateTime(Data[7]);

            System.Guid? RepQID = null;
            if (Data[8] != null && Data[8].Length != 0) 
                RepQID = new Guid(Data[8]);

            System.Guid? GranteeQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                GranteeQID = new Guid(Data[9]);

            System.Guid? ImpactWarehouseQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                ImpactWarehouseQID = new Guid(Data[10]);

            System.Guid? ImpactQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                ImpactQID = new Guid(Data[11]);

            System.String Impact = null;
            if (Data[12] != null && Data[12].Length != 0)
                Impact = Data[12];

            System.Boolean? ExtraCost = null;
            if (Data[13] != null && Data[13].Length != 0)
                ExtraCost = Convert.ToBoolean(Data[13]);

            System.Boolean? UnitCost = null;
            if (Data[14] != null && Data[14].Length != 0)
                UnitCost = Convert.ToBoolean(Data[14]);

            System.Boolean? ChangeDateTime = null;
            if (Data[15] != null && Data[15].Length != 0)
                ChangeDateTime = Convert.ToBoolean(Data[15]);

            System.Guid? BatchQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                BatchQID = new Guid(Data[16]);

            System.Guid? KeeperQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                KeeperQID = new Guid(Data[17]);

            System.Boolean? IsConfirmed = null;
            if (Data[18] != null && Data[18].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[18]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                ConfirmKeeperQID = new Guid(Data[19]);

            System.Boolean? IsDeleted = null;
            if (Data[20] != null && Data[20].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[20]);

            System.Boolean? IsClosed = null;
            if (Data[21] != null && Data[21].Length != 0)
                IsClosed = Convert.ToBoolean(Data[21]);

            System.String ReferenceModule = null;
            if (Data[22] != null && Data[22].Length != 0)
                ReferenceModule = Data[22];

            System.String ReferenceID = null;
            if (Data[23] != null && Data[23].Length != 0)
                ReferenceID = Data[23];

            System.DateTime? ReferenceDate = null;
            if (Data[24] != null && Data[24].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[24]);
            else ReferenceDate = DateTime.Now;

            System.Guid? SourceWarehouseQID = null;
            if (Data[25] != null && Data[25].Length != 0)
                SourceWarehouseQID = new Guid(Data[25]);

            System.Guid? SourceQID = null;
            if (Data[26] != null && Data[26].Length != 0)
                SourceQID = new Guid(Data[26]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Transactions";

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            try
            {
                #region iWrm_Transactions_Sp_Upd
                transactions.iWrm_Transactions_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   WarehouseQIDOld,
                   iQID,
                   iQIDOld,
                   iUID,
                   Description,
                   trDateTime,
                   ReserveEndDateTime,
                   RepQID,
                   GranteeQID,
                   ImpactWarehouseQID,
                   ImpactQID,
                   Impact,
                   ExtraCost,
                   UnitCost,
                   ChangeDateTime,
                   BatchQID,
                   KeeperQID,
                   IsConfirmed,
                   ConfirmKeeperQID,
                   IsDeleted,
                   IsClosed,
                   ReferenceModule,
                   ReferenceID,
                   ReferenceDate,
                   SourceWarehouseQID,
                   SourceQID,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransactions(WarehouseQID, iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transactions_Sp_Del(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            try
            {
                transactions.iWrm_Transactions_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 WarehouseQID,
                                 iQID,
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

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Transactions]", WarehouseQID, iQID, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transactions_Sp_Confirm(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? ConfirmKeeperQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ConfirmKeeperQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Transactions";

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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);


            try
            {
                #region iWrm_Transactions_Sp_Confirm
                transactions.iWrm_Transactions_Sp_Confirm(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   iQID,
                   ConfirmKeeperQID,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                //iMessageText = "Number of effected rows is " + transactions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string messageStatus = "Success";

            if (iMessage != 0)
                messageStatus = "warning";

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTransactions(WarehouseQID, iQID);
            result += "\n}";

            return result;
        }

        string GetTransactions(System.Guid? WarehouseQID, System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? RepQID = null;
            System.Guid? GranteeQID = null;
            System.Guid? ImpactWarehouseQID = null;
            System.Guid? ImpactQID = null;
            System.Guid? BatchQID = null;
            System.Guid? KeeperQID = null;
            System.Guid? ConfirmKeeperQID = null;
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

            iCore.Wrm.iWrm_Transactions transactions = new iCore.Wrm.iWrm_Transactions(Hallmark);
            #region GetTransactions
            transactions.iWrm_Transactions_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             WarehouseQID,
             iQID,
             RepQID,GranteeQID,
             ImpactWarehouseQID,
             ImpactQID,
             BatchQID,
             KeeperQID,
             ConfirmKeeperQID,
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


            foreach (System.Data.DataRow dr in transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transactions.Columns)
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
                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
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

        bool AcceptQry(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "DateTime": result = true; break;
                case "RepQID": result = true; break;
                case "IsConfirmed": result = true; break;
                case "ImpactWarehouseQID": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "Description": result = true; break;
                case "ImpactQID": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "KeeperQID": result = true; break;
                case "CurrentKeeperQID": result = true; break;
                case "SourceWarehouseQID": result = true; break;
                case "SourceQID": result = true; break;
                case "SourceWarehouseQID_Name": result = true; break;
                case "SourceQID_Description": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Description": result = true; break;
                case "DateTime": result = true; break;
                case "ReserveEndDateTime": result = true; break;
                case "RepQID": result = true; break;
                case "GranteeQID": result = true; break;
                case "ImpactWarehouseQID": result = true; break;
                case "ImpactQID": result = true; break;
                case "Impact": result = true; break;
                case "ExtraCost": result = true; break;
                case "UnitCost": result = true; break;
                case "ChangeDateTime": result = true; break;
                case "BatchQID": result = true; break;
                case "KeeperQID": result = true; break;
                case "IsConfirmed": result = true; break;
                case "ConfirmKeeperQID": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsClosed": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "BatchQID_Description": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "KeeperQID_Note": result = true; break;
                case "ConfirmKeeperQID_Note": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "SourceWarehouseQID": result = true; break;
                case "SourceQID": result = true; break;
                case "SourceWarehouseQID_Name": result = true; break;
                case "SourceQID_Description": result = true; break;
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

        bool AcceptKeepers(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "ContactQID": result = true; break;
                case "iAccountQID": result = true; break;
                case "ContactQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
