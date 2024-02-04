using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using DMC_System.iServices.Core.Bas;

namespace DMC_System.iServices.Core.Pos
{
    /// <summary>
    /// Summary description for Transaction_Approvals
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Transaction_Approvals : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Transaction_Approvals()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Approvals_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? RegisterQID = null;
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ApprovalQID = null;
            if (Data[2].Length != 0)
                ApprovalQID = new Guid(Data[2]);

            System.Guid? ContactQID = null;
            if (Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];


            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];


            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];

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

            iCore.Pos.POS_Transaction_Approvals transaction_Approvals = new iCore.Pos.POS_Transaction_Approvals(Hallmark);

            #region transaction_Approvals
            try
            {
                #region POS_Transaction_Approvals_Sp_Qry  
                transaction_Approvals.POS_Transaction_Approvals_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             RegisterQID,
             TransactionQID,
             ApprovalQID,
             ContactQID,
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


            foreach (System.Data.DataRow dr in transaction_Approvals.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_Approvals.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName == "Decimal")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 3);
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
                #region iEta_Items_Fn_Count  
                TotalRecordsNo = transaction_Approvals.POS_Transaction_Approvals_Fn_Count(RegisterQID,null,null,null);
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
                #region POS_Transaction_Approvals_Sp_Qry_Count  
                transaction_Approvals.POS_Transaction_Approvals_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     RegisterQID,
                                     TransactionQID,
                                     ApprovalQID,
                                     ContactQID,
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
            if (RegisterQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iPos].[Transaction_Approvals]", RegisterQID, TransactionQID, ApprovalQID, null, ContactQID.ToString(),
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

            if (TransactionQID == null)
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
                result += ",\"iTransaction\":";
                result += GetTransaction(RegisterQID,TransactionQID);
                result += ",\"iTransactionProducts\":";
                result += GetTransactionItems(RegisterQID, TransactionQID);
            }

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Approvals_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? RegisterQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ApprovalQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ApprovalQID = new Guid(Data[2]);

            System.Guid? ContactQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.String taAction = null;
            if (Data[4] != null && Data[4].Length != 0)
                taAction = Data[4];

            System.Byte? Sequence = null;
            if (Data[5] != null && Data[5].Length != 0)
                Sequence = Convert.ToByte(Data[5]);

            System.DateTime? taDateTime = null;
            if (Data[6] != null && Data[6].Length != 0)
                taDateTime = Convert.ToDateTime(Data[6]);

            System.Byte? Days = null;
            if (Data[7] != null && Data[7].Length != 0)
                Days = Convert.ToByte(Data[7]);

            System.DateTime? ValidDateTime = null;
            if (Data[8] != null && Data[8].Length != 0)
                ValidDateTime = Convert.ToDateTime(Data[8]);

            System.String Status = null;
            if (Data[9] != null && Data[9].Length != 0)
                Status = Data[9];

            System.String Notes = null;
            if (Data[10] != null && Data[10].Length != 0)
                Notes = Data[10];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iPos-Transaction-Approvals";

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

            iCore.Pos.POS_Transaction_Approvals transaction_Approvals = new iCore.Pos.POS_Transaction_Approvals(Hallmark);


            try
            {
                #region POS_Transaction_Approvals_Sp_Ins
                transaction_Approvals.POS_Transaction_Approvals_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref RegisterQID,
                   ref TransactionQID,
                   ref ApprovalQID,
                   ContactQID,
                   taAction,
                   Sequence,
                   taDateTime,
                   Days,
                   ValidDateTime,
                   Status,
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
                iMessageText = "Number of effected rows is " + transaction_Approvals.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            //result += GetTransaction_Approvals(RegisterQID, TransactionQID, ApprovalQID, ContactQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Approvals_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? TransactionQIDOld = null;
            if (Data[3].Length != 0)
                TransactionQIDOld = new Guid(Data[3]);

            System.Guid? ApprovalQID = null;
            if (Data[4].Length != 0)
                ApprovalQID = new Guid(Data[4]);

            System.Guid? ApprovalQIDOld = null;
            if (Data[5].Length != 0)
                ApprovalQIDOld = new Guid(Data[5]);

            System.Guid? ContactQID = null;
            if (Data[6].Length != 0)
                ContactQID = new Guid(Data[6]);

            System.Guid? ContactQIDOld = null;
            if (Data[7].Length != 0)
                ContactQIDOld = new Guid(Data[7]);

            System.String taAction = null;
            if (Data[8] != null && Data[8].Length != 0)
                taAction = Data[8];

            System.Byte? Sequence = null;
            if (Data[9] != null && Data[9].Length != 0)
                Sequence = Convert.ToByte(Data[9]);

            System.DateTime? taDateTime = null;
            if (Data[10] != null && Data[10].Length != 0)
                taDateTime = Convert.ToDateTime(Data[10]);

            System.Byte? Days = null;
            if (Data[11] != null && Data[11].Length != 0)
                Days = Convert.ToByte(Data[11]);

            System.DateTime? ValidDateTime = null;
            if (Data[12] != null && Data[12].Length != 0)
                ValidDateTime = Convert.ToDateTime(Data[12]);

            System.String Status = null;
            if (Data[13] != null && Data[13].Length != 0)
                Status = Data[13];

            System.String Notes = null;
            if (Data[14] != null && Data[14].Length != 0)
                Notes = Data[14];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iPos-Transaction-Approvals";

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

            iCore.Pos.POS_Transaction_Approvals transaction_Approvals = new iCore.Pos.POS_Transaction_Approvals(Hallmark);


            try
            {
                #region POS_Transaction_Approvals_Sp_Upd
                transaction_Approvals.POS_Transaction_Approvals_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   WarehouseQIDOld,
                   TransactionQID,
                   TransactionQIDOld,
                   ApprovalQID,
                   ApprovalQIDOld,
                   ContactQID,
                   ContactQIDOld,
                   taAction,
                   Sequence,
                   taDateTime,
                   Days,
                   ValidDateTime,
                   Status,
                   Notes,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + transaction_Approvals.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in transaction_Approvals.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_Approvals.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            //result += GetTransaction_Approvals(WarehouseQID,TransactionQID,ApprovalQID,ContactQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Approvals_Sp_Del(string[] Credential, string[] Data)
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

            System.Guid? ApprovalQID = null;
            if (Data[2].Length != 0)
                ApprovalQID = new Guid(Data[2]);

            System.Guid? ContactQID = null;
            if (Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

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

            iCore.Pos.POS_Transaction_Approvals transaction_Approvals = new iCore.Pos.POS_Transaction_Approvals(Hallmark);


            try
            {
                transaction_Approvals.POS_Transaction_Approvals_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 WarehouseQID,
                                 TransactionQID,
                                 ApprovalQID,
                                 ContactQID,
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

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iPos].[Transaction_Approvals]", WarehouseQID, null, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string POS_Transaction_Approvals_Sp_Approve(string[] Credential, string[] Data)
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
            if (Data[0] != null && Data[0].Length != 0)
                WarehouseQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

            System.Guid? ApprovalQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ApprovalQID = new Guid(Data[2]);

            System.Guid? ContactQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.String Status = null;
            if (Data[4] != null && Data[4].Length != 0)
                Status = Data[4];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iPos-Transaction-Approvals";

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

            iCore.Pos.POS_Transaction_Approvals transaction_Approvals = new iCore.Pos.POS_Transaction_Approvals(Hallmark);


            try
            {
                #region POS_Transaction_Approvals_Sp_Approve
                transaction_Approvals.POS_Transaction_Approvals_Sp_Approve(
                   iSession,
                   iLang,
                   ref iProcess,
                   WarehouseQID,
                   TransactionQID,
                   ApprovalQID,
                   ContactQID,
                   Status,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                //iMessageText = "Number of effected rows is " + transaction_Approvals.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string msg = "";

            if (!string.IsNullOrEmpty(iMessageText))
            {
                msg = iMessageText.Replace("\r", " ").Replace("\n", " ");
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + msg + "\"}";

            return result;
        }
        string GetTransactionItems(System.Guid? RegisterQID, System.Guid? TransactionQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Int32? SID = null;
            System.Guid? ReasonQID = null;
            System.Guid? ItemQID = null;
            System.Int32? CopyID = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? BatchID = null;
            System.Int32? BatchSID = null;
            System.Guid? SalesmenQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Guid? PriceTierQID = null;
            System.Guid? ManualDiscountQID = null;
            System.Guid? CustomerDiscountQID = null;
            System.Guid? PromotionQID = null;
            System.Guid? PromotionDiscountQID = null;
            System.Guid? TaxQID = null;
            System.Guid? OriginalRegisterQID = null;
            System.Guid? OriginalTransactionQID = null;
            System.Int32? OriginalSID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];

            #endregion

            iCore.Pos.POS_Transaction_Items transaction_Items = new iCore.Pos.POS_Transaction_Items(Hallmark);

            #region GetTransactions
            transaction_Items.POS_Transaction_Items_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    SID,
                                                    ReasonQID,
                                                    ItemQID,
                                                    CopyID,
                                                    UomQID,
                                                    PackageQID,
                                                    BatchID,
                                                    BatchSID,
                                                    SalesmenQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    PriceTierQID,
                                                    ManualDiscountQID,
                                                    CustomerDiscountQID,
                                                    PromotionQID,
                                                    PromotionDiscountQID,
                                                    TaxQID,
                                                    OriginalRegisterQID,
                                                    OriginalTransactionQID,
                                                    OriginalSID,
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


            foreach (System.Data.DataRow dr in transaction_Items.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_Items.Columns)
                {
                    if (!AcceptTransactionProducts(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand") ||
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("ManualPrice")  ||
                        dc.ColumnName.Contains("TotalPrice")  ||
                        dc.ColumnName.Contains("ManualDiscount")  ||
                        dc.ColumnName.Contains("ItemTaxes")  ||
                        dc.ColumnName.Contains("NetTotalPriceAfterTax")  
                       )
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 4;
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("BatchExpiredDate") || dc.ColumnName.Contains("ExpiredDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);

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


        string GetTransaction_Approvals(System.Guid? RegisterQID, System.Guid? TransactionQID, System.Guid? ApprovalQID, System.Guid? ContactQID)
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

            iCore.Pos.POS_Transaction_Approvals transaction_Approvals = new iCore.Pos.POS_Transaction_Approvals(Hallmark);
            #region GetReceivers
            transaction_Approvals.POS_Transaction_Approvals_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             RegisterQID,
             TransactionQID,
             ApprovalQID,
             ContactQID,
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


            foreach (System.Data.DataRow dr in transaction_Approvals.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in transaction_Approvals.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        string GetTransaction(System.Guid? RegisterQID, System.Guid? TransactionQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? ReceiptQID= null;
            System.Guid? ReasonQID= null;
            System.Guid? StoreQID= null;
            System.Guid? CashierQID= null;
            System.Guid? CustomerQID= null; 
            System.Guid? PriceTierQID= null;
            System.Guid? TaxQID= null; 
            System.Guid? CurrencyQID= null; 
            System.Guid? ManualDiscountQID= null; 
            System.Guid? CustomerDiscountQID= null; 
            System.Guid? PromotionDiscountQID= null;
            System.Guid? CouponQID= null;
            System.Guid? VoucherQID= null;
            System.Guid? PointQID= null;
            System.Guid? OriginalRegisterQID= null;
            System.Guid? OriginalTransactionQID= null;
            System.Guid? WarehouseQID= null;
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

            iCore.Pos.POS_Transactions transactions = new iCore.Pos.POS_Transactions(Hallmark);
            #region GetTransactions
            transactions.POS_Transactions_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    RegisterQID,
                                                    TransactionQID,
                                                    ReceiptQID,
                                                    ReasonQID,
                                                    StoreQID,
                                                    CashierQID,
                                                    CustomerQID,
                                                    PriceTierQID,
                                                    TaxQID,
                                                    CurrencyQID,
                                                    ManualDiscountQID,
                                                    CustomerDiscountQID,
                                                    PromotionDiscountQID,
                                                    CouponQID,
                                                    VoucherQID,
                                                    PointQID,
                                                    OriginalRegisterQID,
                                                    OriginalTransactionQID,
                                                    WarehouseQID,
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
                    if (!AcceptTransaction(dc.ColumnName))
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
                    if (
                        dc.ColumnName.Contains("Value") || 
                        dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("ItemTaxes") ||
                        dc.ColumnName.Contains("ItemTotal") ||
                        dc.ColumnName.Contains("Total") 
                      )
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        Dec = 4;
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
                case "RegisterQID": result = true; break;
                case "RegisterQID_Name": result = true; break;
                case "TransactionQID": result = true; break;
                case "ApprovalQID": result = true; break;
                case "ContactQID": result = true; break;
                case "Action": result = true; break;
                case "Sequence": result = true; break;
                case "DateTime": result = true; break;
                case "Days": result = true; break;
                case "ValidDateTime": result = true; break;
                case "Status": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangAction": result = true; break;
                case "iLangStatus": result = true; break;
                case "iLangNotes": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ApprovalQID_Description": result = true; break;
                case "iLangApprovalQID_Description": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "iLangContactQID_Name": result = true; break;
                case "TransactionQID_Description": result = true; break;
                case "iLangTransactionQID_Description": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptTransaction(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iSID": result = true; break;
                case "Description": result = true; break;
                case "DateTime": result = true; break;
                case "Total": result = true; break;
                case "ItemDiscount": result = true; break;
                case "ItemTaxes": result = true; break;
                case "ItemTotal": result = true; break;
                case "ReceiptQID": result = true; break;
                case "ReasonQID": result = true; break;
                case "StoreQID": result = true; break;
                case "CashierQID": result = true; break;
                case "CustomerQID": result = true; break;
                case "ChangeDateTime": result = true; break;
                case "BatchQID": result = true; break;
                case "KeeperQID": result = true; break;
                case "ConfirmKeeperQID": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsClosed": result = true; break;
                case "ReferenceModule": result = true; break;
                case "ReferenceID": result = true; break;
                case "ReferenceDate": result = true; break;
                case "SourceWarehouseQID": result = true; break;
                case "SourceQID": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangDescription": result = true; break;
                case "iLangImpact": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "iLangImpactQID_Name": result = true; break;
                case "BatchQID_Description": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "KeeperQID_Note": result = true; break;
                case "iLangKeeperQID_Note": result = true; break;
                case "ConfirmKeeperQID_Note": result = true; break;
                case "iLangConfirmKeeperQID_Note": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "iLangGranteeQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "ReceiptQID_Name": result = true; break;
                case "ReasonQID_Name": result = true; break;
                case "StoreQID_Name": result = true; break;
                case "CashierQID_Name": result = true; break;
                case "CustomerQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                case "iLangImpactWarehouseQID_Name": result = true; break;
                case "SourceWarehouseQID_Name": result = true; break;
                case "iLangSourceWarehouseQID_Name": result = true; break;  
                case "SourceQID_Description": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptTransactionProducts(string name)
        {
            bool result = false;
            switch (name)
            {
                case "WarehouseQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "SID": result = true; break;
                case "ItemName": result = true; break;
                case "BarCode": result = true; break;
                case "ProductQID": result = true; break;
                case "KitQID": result = true; break;
                case "RootQID": result = true; break;
                case "Decimal": result = true; break;
                case "CopySID": result = true; break;
                case "OriginNumber": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "NetTotalPriceAfterTax": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExpiredDate": result = true; break;
                case "Quantity": result = true; break;
                case "UnitCost": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "TotalCost": result = true; break;
                case "ExtraCost": result = true; break;
                case "DateTime": result = true; break;
                case "AllocatedEndDateTime": result = true; break;
                case "RepQID": result = true; break;
                case "GranteeQID": result = true; break;
                case "ImpactWarehouseQID": result = true; break;
                case "ImpactQID": result = true; break;
                case "Impact": result = true; break;
                case "LocalImpactQuantity": result = true; break;
                case "ImpactQuantity": result = true; break;
                case "LocalOnHand": result = true; break;
                case "LocalAllocatedQuantity": result = true; break;
                case "LocalFreeQuantity": result = true; break;
                case "OnHand": result = true; break;
                case "AllocatedQuantity": result = true; break;
                case "FreeQuantity": result = true; break;
                case "SourceSID": result = true; break;
                case "KeeperQID": result = true; break;
                case "IsConfirmed": result = true; break;
                case "ConfirmKeeperQID": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsClosed": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iLangOriginNumber": result = true; break;
                case "iLangValueSeries": result = true; break;
                case "iLangImpact": result = true; break;
                case "iLangNotes": result = true; break;
                case "TransactionQID_iUID": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "CopySID_OriginNumber": result = true; break;
                case "iLangCopySID_OriginNumber": result = true; break;
                case "ProductQID_iUID": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "WarehouseQID_iUID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "KitQID_Name": result = true; break;
                case "iLangKitQID_Name": result = true; break;
                case "RootQID_Name": result = true; break;
                case "iLangRootQID_Name": result = true; break;
                case "BatID": result = true; break;
                case "Description": result = true; break;
                case "ExpID": result = true; break;
                case "iLangBatchSID_Notes": result = true; break;
                case "SourceSID_Notes": result = true; break;
                case "iLangSourceSID_Notes": result = true; break;
                case "KeeperQID_Note": result = true; break;
                case "iLangKeeperQID_Note": result = true; break;
                case "ConfirmKeeperQID_Note": result = true; break;
                case "iLangConfirmKeeperQID_Note": result = true; break;
                case "ImpactWarehouseQID_iUID": result = true; break;
                case "ImpactWarehouseQID_Name": result = true; break;
                case "iLangImpactWarehouseQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "iLangGranteeQID_Name": result = true; break;
                case "ImpactQID_Name": result = true; break;
                case "iLangImpactQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "iLangBarCode_BarCode": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "BatchLot": result = true; break;
                case "BatchExpiredDate": result = true; break;
                case "BatP_ID": result = true; break;
                case "BatchQID_iUID": result = true; break;
                case "BatchQID_iVID": result = true; break;
                case "ImpactSign": result = true; break;
                case "ProductionDate": result = true; break;
                case "ItemQID_iUID": result = true; break;
                case "ItemQID_Name": result = true; break;
                case "BatchID": result = true; break;
                case "BatchID_Lot": result = true; break;
                case "ManualPrice": result = true; break;
                case "TotalPrice": result = true; break;
                case "ManualDiscount": result = true; break;
                case "ItemTaxes": result = true; break;
    
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "WarehouseQID": result = true; break;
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
