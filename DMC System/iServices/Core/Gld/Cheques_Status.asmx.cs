using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Cheques_Status
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Cheques_Status : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Cheques_Status()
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
            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? ContactQID = null;
            if (Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.Guid? GranteeBankQID = null;
            if (Data[4].Length != 0)
                GranteeBankQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? CycleQID = null;
            if (Data[6].Length != 0)
                CycleQID = new Guid(Data[6]);

            System.Int32? StatusID = null;
            if (Data[7].Length != 0)
                StatusID = Convert.ToInt32(Data[7]);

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

            iCore.Gld.iGld_Cheques_Status cheque_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = cheque_Status.GetOrigin(ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    ContactQID,
                                                    GranteeBankQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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
            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? ContactQID = null;
            if (Data[3].Length != 0)
                ContactQID = new Guid(Data[3]);

            System.Guid? GranteeBankQID = null;
            if (Data[4].Length != 0)
                GranteeBankQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? CycleQID = null;
            if (Data[6].Length != 0)
                CycleQID = new Guid(Data[6]);

            System.Int32? StatusID = null;
            if (Data[7].Length != 0)
                StatusID = Convert.ToInt32(Data[7]);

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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);

            string iMessageText = "";

            try
            {
                                    #region GetView
                                  cheques_Status.GetView(ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    ContactQID,
                                                    GranteeBankQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
                                               iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + cheques_Status.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in cheques_Status.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in cheques_Status.Columns)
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
        public string iGld_Cheques_Status_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? BankQID = null;
            if (Data[3].Length != 0)
                BankQID = new Guid(Data[3]);

            System.Guid? GranteeQID = null;
            if (Data[4].Length != 0)
                GranteeQID = new Guid(Data[4]);

            System.Guid? ContactQID = null;
            if (Data[5].Length != 0)
                ContactQID = new Guid(Data[5]);

            System.Guid? GranteeBankQID = null;
            if (Data[6].Length != 0)
                GranteeBankQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? CycleQID = null;
            if (Data[8].Length != 0)
                CycleQID = new Guid(Data[8]);

            System.Int32? StatusID = null;
            if (Data[9].Length != 0)
                StatusID = Convert.ToInt32(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11].Length != 0)
                Where = Data[11];

            System.String Keyword = null;
            if (Data[12].Length != 0)
                Keyword = Data[12];

            System.String Order = null;
            if (Data[13].Length != 0)
                Order = Data[13];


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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            #region Cheques_Status
            try
            {
                #region iGld_Cheques_Status_Sp_Qry  
                cheques_Status.iGld_Cheques_Status_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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


            foreach (System.Data.DataRow dr in cheques_Status.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in cheques_Status.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName == "Value" || dc.ColumnName == "LocalValue")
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
                #region iGld_Cheques_Status_Fn_Count  
                TotalRecordsNo = cheques_Status.iGld_Cheques_Status_Fn_Count(null,null);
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
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                cheques_Status.iGld_Cheques_Status_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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
            if (ChequeQID != null && SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iGld].[Cheques_Status]", ChequeQID, null, null, SID, null,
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

            if (ChequeQID == null && SID == null)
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
        public string iGld_Cheques_Status_Sp_Qry_Filter(string[] Credential, string[] Data)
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

            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? BankQID = null;
            if (Data[3].Length != 0)
                BankQID = new Guid(Data[3]);

            System.Guid? GranteeQID = null;
            if (Data[4].Length != 0)
                GranteeQID = new Guid(Data[4]);

            System.Guid? ContactQID = null;
            if (Data[5].Length != 0)
                ContactQID = new Guid(Data[5]);

            System.Guid? GranteeBankQID = null;
            if (Data[6].Length != 0)
                GranteeBankQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? CycleQID = null;
            if (Data[8].Length != 0)
                CycleQID = new Guid(Data[8]);

            System.Int32? StatusID = null;
            if (Data[9].Length != 0)
                StatusID = Convert.ToInt32(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11].Length != 0)
                Where = Data[11];

            System.String Keyword = null;
            if (Data[12].Length != 0)
                Keyword = Data[12];

            System.String Order = null;
            if (Data[13].Length != 0)
                Order = Data[13];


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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            #region Cheques_Status
            try
            {
                #region iGld_Cheques_Status_Sp_Qry  
                cheques_Status.iGld_Cheques_Status_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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


            foreach (System.Data.DataRow dr in cheques_Status.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in cheques_Status.Columns)
                {
                    if (!AcceptQry(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    if (dc.ColumnName == "Value" || dc.ColumnName == "LocalValue")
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
                #region iGld_Cheques_Fn_Count  
                TotalRecordsNo = cheques_Status.iGld_Cheques_Status_Fn_Count(null,null);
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
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                cheques_Status.iGld_Cheques_Status_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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
            if (ChequeQID != null && SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iGld].[Cheques_Status]", ChequeQID, null, null, SID, null,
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

            if (ChequeQID == null && SID == null)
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
        public string iGld_Cheques_Status_Sp_ViewQry(string[] Credential, string[] Data)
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

            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? BankQID = null;
            if (Data[3].Length != 0)
                BankQID = new Guid(Data[3]);

            System.Guid? GranteeQID = null;
            if (Data[4].Length != 0)
                GranteeQID = new Guid(Data[4]);

            System.Guid? ContactQID = null;
            if (Data[5].Length != 0)
                ContactQID = new Guid(Data[5]);

            System.Guid? GranteeBankQID = null;
            if (Data[6].Length != 0)
                GranteeBankQID = new Guid(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? CycleQID = null;
            if (Data[8].Length != 0)
                CycleQID = new Guid(Data[8]);

            System.Int32? StatusID = null;
            if (Data[9].Length != 0)
                StatusID = Convert.ToInt32(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11].Length != 0)
                Where = Data[11];

            System.String Keyword = null;
            if (Data[12].Length != 0)
                Keyword = Data[12];

            System.String Order = null;
            if (Data[13].Length != 0)
                Order = Data[13];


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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            #region Cheques_Status
            try
            {
                #region iGld_Cheques_Status_Sp_Qry  
                cheques_Status.iGld_Cheques_Status_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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


            foreach (System.Data.DataRow dr in cheques_Status.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in cheques_Status.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else if (dc.ColumnName == "Value" || dc.ColumnName == "LocalValue")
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
                #region iGld_Cheques_Status_Fn_Count  
                TotalRecordsNo = cheques_Status.iGld_Cheques_Status_Fn_Count(null, null);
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
                #region iWrm_Transaction_Products_Sp_Qry_Count  
                cheques_Status.iGld_Cheques_Status_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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
            

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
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
        public string iGld_Cheques_Status_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1] != null && Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.DateTime? StatusDate = null;
            if (Data[2] != null && Data[2].Length != 0)
                StatusDate = Convert.ToDateTime(Data[2]);

            System.String iUID = null;
            if (Data[3] != null && Data[3].Length != 0)
                iUID = Data[3];

            System.String ChequeNo = null;
            if (Data[4] != null && Data[4].Length != 0)
                ChequeNo = Data[4];

            System.Guid? AccountantQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                AccountantQID = new Guid(Data[5]);

            System.Guid? ContactQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                ContactQID = new Guid(Data[6]);

            System.Guid? GranteeBankQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                GranteeBankQID = new Guid(Data[7]);

            System.Guid? CurrencyQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                CurrencyQID = new Guid(Data[8]);

            System.Byte? Exchange = null;
            if (Data[9] != null && Data[9].Length != 0)
                Exchange = Convert.ToByte(Data[9]);

            System.Decimal? ExchangeValue = null;
            if (Data[10] != null && Data[10].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[10]);

            System.Decimal? chStatValue = null;
            if (Data[11] != null && Data[11].Length != 0)
                chStatValue = Convert.ToDecimal(Data[11]);

            System.Decimal? LocalValue = null;
            if (Data[12] != null && Data[12].Length != 0)
                LocalValue = Convert.ToDecimal(Data[12]);

            System.String ValueText = null;
            if (Data[13] != null && Data[13].Length != 0)
                ValueText = Data[13];

            System.String LocalValueText = null;
            if (Data[14] != null && Data[14].Length != 0)
                LocalValueText = Data[14];

            System.Guid? CycleQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                CycleQID = new Guid(Data[15]);

            System.Int32? StatusID = null;
            if (Data[16] != null && Data[16].Length != 0)
                StatusID = Convert.ToInt32(Data[16]);

            System.String Notes = null;
            if (Data[17] != null && Data[17].Length != 0)
                Notes = Data[17];

            System.String Impact = null;
            if (Data[18] != null && Data[18].Length != 0)
                Impact = Data[18];

            System.Boolean? IsFinished = null;
            if (Data[19] != null && Data[19].Length != 0)
                IsFinished = Convert.ToBoolean(Data[19]);
            

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iGld-Cheques-Status";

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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            try
            {
                #region iGld_Cheques_Status_Sp_Ins
                cheques_Status.iGld_Cheques_Status_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChequeQID,
                   SID,
                   StatusDate,
                   iUID,
                   AccountantQID,
                   ContactQID,
                   GranteeBankQID,
                   CurrencyQID,
                   Exchange,
                   ExchangeValue,
                   chStatValue,
                   LocalValue,
                   ValueText,
                   LocalValueText,
                   CycleQID,
                   StatusID,
                   Notes,
                   Impact,
                   IsFinished,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + cheques_Status.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetChequesStatus(ChequeQID,SID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Cheques_Status_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Guid? ChequeQIDOld = null;
            if (Data[1].Length != 0)
                ChequeQIDOld = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2] != null && Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Int32? SIDOld = null;
            if (Data[3] != null && Data[3].Length != 0)
                SIDOld = Convert.ToInt32(Data[3]);

            System.DateTime? StatusDate = null;
            if (Data[4] != null && Data[4].Length != 0)
                StatusDate = Convert.ToDateTime(Data[4]);

            System.String iUID = null;
            if (Data[5] != null && Data[5].Length != 0)
                iUID = Data[5];

            System.String ChequeNo = null;
            if (Data[6] != null && Data[6].Length != 0)
                ChequeNo = Data[6];

            System.Guid? AccountantQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                AccountantQID = new Guid(Data[7]);

            System.Guid? BankQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                BankQID = new Guid(Data[8]);

            System.Guid? GranteeQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                GranteeQID = new Guid(Data[9]);

            System.String GranteeName = null;
            if (Data[10] != null && Data[10].Length != 0)
                GranteeName = Data[10];

            System.Guid? ContactQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                ContactQID = new Guid(Data[11]);

            System.Guid? GranteeBankQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                GranteeBankQID = new Guid(Data[12]);

            System.Guid? CurrencyQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);

            System.Byte? Exchange = null;
            if (Data[14] != null && Data[14].Length != 0)
                Exchange = Convert.ToByte(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Decimal? chStatValue = null;
            if (Data[16] != null && Data[16].Length != 0)
                chStatValue = Convert.ToDecimal(Data[16]);

            System.Decimal? LocalValue = null;
            if (Data[17] != null && Data[17].Length != 0)
                LocalValue = Convert.ToDecimal(Data[17]);

            System.String ValueText = null;
            if (Data[18] != null && Data[18].Length != 0)
                ValueText = Data[18];

            System.String LocalValueText = null;
            if (Data[19] != null && Data[19].Length != 0)
                LocalValueText = Data[19];

            System.DateTime? CreateDate = null;
            if (Data[20] != null && Data[20].Length != 0)
                CreateDate = Convert.ToDateTime(Data[20]);

            System.DateTime? chStatDate = null;
            if (Data[21] != null && Data[21].Length != 0)
                chStatDate = Convert.ToDateTime(Data[21]);

            System.DateTime? DueDate = null;
            if (Data[22] != null && Data[22].Length != 0)
                DueDate = Convert.ToDateTime(Data[22]);

            System.Guid? CycleQID = null;
            if (Data[23] != null && Data[23].Length != 0)
                CycleQID = new Guid(Data[23]);

            System.Int32? StatusID = null;
            if (Data[24] != null && Data[24].Length != 0)
                StatusID = Convert.ToInt32(Data[24]);

            System.String Notes = null;
            if (Data[25] != null && Data[25].Length != 0)
                Notes = Data[25];

            System.String Impact = null;
            if (Data[26] != null && Data[26].Length != 0)
                Impact = Data[26];

            System.Boolean? IsFinished = null;
            if (Data[27] != null && Data[27].Length != 0)
                IsFinished = Convert.ToBoolean(Data[27]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iGld-Cheques-Status";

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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            try
            {
                #region iGld_Cheques_Status_Sp_Upd
                cheques_Status.iGld_Cheques_Status_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChequeQID,
                   ChequeQIDOld,
                   SID,
                   SIDOld,
                   StatusDate,
                   iUID,
                   ChequeNo,
                   AccountantQID,
                   BankQID,
                   GranteeQID,
                   GranteeName,
                   GranteeBankQID,
                   ContactQID,
                   CurrencyQID,
                   Exchange,
                   ExchangeValue,
                   chStatValue,
                   LocalValue,
                   ValueText,
                   LocalValueText,
                   CreateDate,
                   chStatDate,
                   DueDate,
                   CycleQID,
                   StatusID,
                   Notes,
                   Impact,
                   IsFinished,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + cheques_Status.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetChequesStatus(ChequeQID,SID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Cheques_Status_Sp_Del(string[] Credential, string[] Data)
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


            System.Guid? ChequeQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1] != null && Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2] != null && Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3] != null && Data[3].Length != 0)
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
            //iAccountQID = (Guid)iAcc["ChequeQID"];
            #endregion

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            try
            {
                cheques_Status.iGld_Cheques_Status_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 ChequeQID,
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

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iGld].[Cheques_Status]", ChequeQID, null, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }
        
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Cheques_Status_Sp_Finish (string[] Credential, string[] Data)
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


            System.Guid? ChequeQID = null;
            if (Data[0].Length != 0)
                ChequeQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1] != null && Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iGld-Cheques-Status";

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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);


            try
            {
                #region iGld_Cheques_Status_Sp_Finish
                cheques_Status.iGld_Cheques_Status_Sp_Finish(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChequeQID,
                   SID,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + cheques_Status.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetChequesStatus(ChequeQID, SID);
            result += "\n}";

            return result;
        }

        string GetChequesStatus(System.Guid? ChequeQID, System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? AccountantQID = null;
            System.Guid? BankQID = null;
            System.Guid? GranteeQID = null;
            System.Guid? GranteeBankQID = null;
            System.Guid? ContactQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? CycleQID = null;
            System.Int32? StatusID = null;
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

            iCore.Gld.iGld_Cheques_Status cheques_Status = new iCore.Gld.iGld_Cheques_Status(Hallmark);
            #region GetChequesStatus
            cheques_Status.iGld_Cheques_Status_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChequeQID,
                                                    SID,
                                                    AccountantQID,
                                                    BankQID,
                                                    GranteeQID,
                                                    GranteeBankQID,
                                                    ContactQID,
                                                    CurrencyQID,
                                                    CycleQID,
                                                    StatusID,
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


            foreach (System.Data.DataRow dr in cheques_Status.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in cheques_Status.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName.Contains("Date"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    if (dc.ColumnName == "Value" || dc.ColumnName == "LocalValue")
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
                case "ChequeQID": result = true; break;
                case "SID": result = true; break;
                case "StatusDate": result = true; break;
                case "iUID": result = true; break;
                case "AccountantQID": result = true; break;
                case "ContactQID": result = true; break;
                case "GranteeBankQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ValueText": result = true; break;
                case "LocalValueText": result = true; break;
                case "CycleQID": result = true; break;
                case "StatusID": result = true; break;
                case "Notes": result = true; break;
                case "Impact": result = true; break;
                case "IsFinished": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "AccountantQID_Note": result = true; break;
                case "BankQID_Name": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "GranteeBankQID_Name": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "CycleQID_Description": result = true; break;
                case "StatusID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptQry(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChequeQID": result = true; break;
                case "SID": result = true; break;
                case "StatusDate": result = true; break;
                case "iUID": result = true; break;
                case "AccountantQID": result = true; break;
                case "ContactQID": result = true; break;
                case "GranteeBankQID": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ValueText": result = true; break;
                case "LocalValueText": result = true; break;
                case "CycleQID": result = true; break;
                case "StatusID": result = true; break;
                case "Notes": result = true; break;
                case "Impact": result = true; break;
                case "IsFinished": result = true; break;
                case "iAccountQID": result = true; break;
                case "AccountantQID_Note": result = true; break;
                case "BankQID_Name": result = true; break;
                case "GranteeQID_Name": result = true; break;
                case "GranteeBankQID_Name": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "CycleQID_Description": result = true; break;
                case "StatusID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "ChequeQID": result = true; break;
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
