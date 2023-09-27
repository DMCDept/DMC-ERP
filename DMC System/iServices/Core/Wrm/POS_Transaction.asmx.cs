using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Data;
using DMC_System.iServices.Core.Cnt;

namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for POS_Transaction
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class POS_Transaction : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public POS_Transaction()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_POS_Transactions_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iStoreQID = null;
            if (Data[2].Length != 0)
                iStoreQID = new Guid(Data[2]);

            System.Guid? WarehouseQID = null;
            if (Data[3].Length != 0)
                WarehouseQID = new Guid(Data[3]);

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
            }
            #endregion

            iCore.Wrm.iWrm_Transaction_POS_Transactions transaction_POS_Transactions = new iCore.Wrm.iWrm_Transaction_POS_Transactions(Hallmark);


            #region transaction_POS_Transactions
            try
            {
                #region iWrm_Transaction_POS_Transactions_Sp_Qry  
                transaction_POS_Transactions.iWrm_Transaction_POS_Transactions_Sp_Qry(
                            ref iAffectedRowsNo,
                        iSession,
                        iLang,
                        ref iProcess,
                        RegisterQID,
                        TransactionQID,
                        iStoreQID,
                        WarehouseQID,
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


            foreach (System.Data.DataRow dr in transaction_POS_Transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_POS_Transactions.Columns)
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
                    if (dc.ColumnName.Contains("Value") ||
                        dc.ColumnName.Contains("Total") ||
                        dc.ColumnName.Contains("Local") ||
                        dc.ColumnName == "Discount" ||
                        dc.ColumnName.Contains("Balance") ||
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand"))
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
        public string iWrm_Transaction_POS_Transactions_Sp_Del(string[] Credential, string[] Data)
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
            if (Data[0].Length != 0)
                RegisterQID = new Guid(Data[0]);

            System.Guid? TransactionQID = null;
            if (Data[1].Length != 0)
                TransactionQID = new Guid(Data[1]);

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

            iCore.Wrm.iWrm_Transaction_POS_Transactions transactions = new iCore.Wrm.iWrm_Transaction_POS_Transactions(Hallmark);


            try
            {
                transactions.iWrm_Transaction_POS_Transactions_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 RegisterQID,
                                 TransactionQID,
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

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Transaction_POS_Transactions]", RegisterQID, TransactionQID, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_POS_Transactions_Sp_Preview(string[] Credential, string[] Data)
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

            iCore.Wrm.iWrm_Transaction_POS_Transactions transactions = new iCore.Wrm.iWrm_Transaction_POS_Transactions(Hallmark);


            try
            {
                #region iWrm_Transaction_POS_Transactions_Sp_Preview
                transactions.iWrm_Transaction_POS_Transactions_Sp_Preview(
                    iSession,
                    iLang,
                    ref iProcess,
                   WarehouseQID,
                   iQID,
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_POS_Transactions_Sp_Finish(string[] Credential, string[] Data)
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

            iCore.Wrm.iWrm_Transaction_POS_Transactions transactions = new iCore.Wrm.iWrm_Transaction_POS_Transactions(Hallmark);


            try
            {
                #region iWrm_Transaction_POS_Transactions_Sp_Finish
                transactions.iWrm_Transaction_POS_Transactions_Sp_Finish(iSession,
                    iLang,
                    ref iProcess,
                    WarehouseQID,
                    iQID,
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

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Transaction_POS_Transactions_Link(string[] Credential, string[] Data)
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
            if (Data[1].Length != 0)
                    iQID = new Guid(Data[1]);


            System.String iSID = null;
            if (Data[2].Length != 0)
                iSID = Data[2];

            System.Guid? iAccountQID = null;

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = "iSID = '" + iSID + "'";
            System.String Keyword = null;
            System.String Order = null;

            System.Guid? RegisterQID = null;
            Guid? TransactionQID = null;
            System.String iVID = null;
            System.Guid? iStoreQID = null;
            Boolean IsFinished = false;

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

            iCore.Store.POS_Transactions transactions = new iCore.Store.POS_Transactions(Hallmark);

            #region Transactions
            try
            {
                #region POS_Transactions_Sp_Qry  
                transactions.POS_Transactions_Sp_Qry_Standard(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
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



            if(transactions.Rows.Count == 1)
            {
                iCore.Wrm.iWrm_Transaction_POS_Transactions transaction_POS_Transactions = new iCore.Wrm.iWrm_Transaction_POS_Transactions(Hallmark);

                DataRow row = transactions.Rows[0];

                RegisterQID = new Guid(row["RegisterQID"].ToString());
                TransactionQID = new Guid(row["TransactionQID"].ToString());
                iVID = row["iVID"].ToString();
                iStoreQID = new Guid(row["StoreQID"].ToString());

                #region transaction_POS_Transactions
                    try
                    {
                    #region iWrm_Transaction_POS_Transactions_Sp_Ins  
                    transaction_POS_Transactions.iWrm_Transaction_POS_Transactions_Sp_Ins(
                            iSession,
                            iLang,
                            ref iProcess,
                            RegisterQID,
                            TransactionQID,
                            iSID,
                            iVID,
                            iStoreQID,
                            WarehouseQID,
                            iQID,
                            IsFinished,
                            iAccountQID,
                            HttpContext.Current.User.Identity.Name,
                            DateTime.Now,
                            "DMS-iWrm-POS-Transactions",
                            HttpContext.Current.Request.ServerVariables["REMOTE_HOST"],
                            iUser,
                            ref iMessage,
                            ref iMessageText);
                        #endregion
                    }
                    catch (Exception e)
                    {
                        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                        return result;
                    }

            #endregion
            }
            else
            {
                iMessageText = "Number of effected rows is 0";

                result = "{\"iClass\":\"Danger\", \"iMessage\":\"POS Transaction iSID Doesn't Exsist\"}";
                return result;
            }

            #endregion

            string iclass = "";

            if (iMessage == 0)
                iclass = "Success";
            else
                iclass = "Danger";

            string msg = "";
            if (!string.IsNullOrEmpty(iMessageText))
            {
                msg = iMessageText.Replace("\r", " ").Replace("\n", " ");
            }

            result = "{\"iClass\":\"" + iclass + "\", \"iMessage\":\"" + msg + "\",\n";
            result += "\"iData\":";
            result += GetTransactions(RegisterQID, TransactionQID);
            result += "\n}";

            return result;
        }

        string GetTransactions(System.Guid? RegisterQID, System.Guid? TransactionQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? WarehouseQID = null;
            System.Guid? iStoreQID = null;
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

            iCore.Wrm.iWrm_Transaction_POS_Transactions transaction_POS_Transactions = new iCore.Wrm.iWrm_Transaction_POS_Transactions(Hallmark);
            #region GetTransactions
            transaction_POS_Transactions.iWrm_Transaction_POS_Transactions_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             RegisterQID,
             TransactionQID,
             iStoreQID,
             WarehouseQID,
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


            foreach (System.Data.DataRow dr in transaction_POS_Transactions.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in transaction_POS_Transactions.Columns)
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
                    if (dc.ColumnName.Contains("Value") || 
                        dc.ColumnName.Contains("Total") ||
                        dc.ColumnName.Contains("Local") ||
                        dc.ColumnName == "Discount" ||
                        dc.ColumnName.Contains("Balance") || 
                        dc.ColumnName.Contains("Quantity") ||
                        dc.ColumnName.Contains("OnHand"))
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RegisterQID": result = true; break;
                case "TransactionQID": result = true; break;
                case "iSID": result = true; break;
                case "iVID": result = true; break;
                case "TransactionDateTime": result = true; break;
                case "StartDateTime": result = true; break;
                case "EndDateTime": result = true; break;
                case "DateTime": result = true; break;
                case "ReceiptQID": result = true; break;
                case "Type": result = true; break;
                case "ReasonQID": result = true; break;
                case "StoreQID": result = true; break;
                case "CashierQID": result = true; break;
                case "SalesmanCount": result = true; break;
                case "CustomerQID": result = true; break;
                case "PriceTierQID": result = true; break;
                case "TaxQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyRateID": result = true; break;
                case "CurrencyRate": result = true; break;
                case "ItemTotal": result = true; break;
                case "LocalItemTotal": result = true; break;
                case "ItemTaxes": result = true; break;
                case "LocalItemTaxes": result = true; break;
                case "ManualDiscountQID": result = true; break;
                case "ManualDiscountPercentage": result = true; break;
                case "ManualDiscount": result = true; break;
                case "LocalManualDiscount": result = true; break;
                case "ItemDiscount": result = true; break;
                case "LocalItemDiscount": result = true; break;
                case "CustomerDiscountQID": result = true; break;
                case "CustomerDiscountPercentage": result = true; break;
                case "CustomerDiscount": result = true; break;
                case "LocalCustomerDiscount": result = true; break;
                case "PromotionDiscountQID": result = true; break;
                case "PromotionDiscountPercentage": result = true; break;
                case "PromotionDiscount": result = true; break;
                case "LocalPromotionDiscount": result = true; break;
                case "Discount": result = true; break;
                case "LocalDiscount": result = true; break;
                case "CouponQID": result = true; break;
                case "CouponValue": result = true; break;
                case "LocalCouponValue": result = true; break;
                case "VoucherQID": result = true; break;
                case "VoucherValue": result = true; break;
                case "LocalVoucherValue": result = true; break;
                case "PointQID": result = true; break;
                case "Rounding": result = true; break;
                case "LocalRounding": result = true; break;
                case "Total": result = true; break;
                case "LocalTotal": result = true; break;
                case "Description": result = true; break;
                case "OriginalRegisterQID": result = true; break;
                case "OriginalTransactionQID": result = true; break;
                case "Remainder": result = true; break;
                case "LocalRemainder": result = true; break;
                case "Fund": result = true; break;
                case "LocalFund": result = true; break;
                case "ForTesting": result = true; break;
                case "IsDeleted": result = true; break;
                case "IsParked": result = true; break;
                case "PosIsFinished": result = true; break;
                case "InShift": result = true; break;
                case "PrintCount": result = true; break;
                case "iAccountQID": result = true; break;
                case "ReferenceID": result = true; break;
                case "ReferenceDate": result = true; break;
                case "ETAStatus": result = true; break;
                case "EtaUUID": result = true; break;
                case "CustomerName": result = true; break;
                case "iStoreQID": result = true; break;
                case "WarehouseQID": result = true; break;
                case "iQID": result = true; break;
                case "IsFinished": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                case "iLangiSID": result = true; break;
                case "iLangiVID": result = true; break;
                case "iStoreQID_Notes": result = true; break;
                case "iLangiStoreQID_Notes": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "ContactQID_Name": result = true; break;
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
