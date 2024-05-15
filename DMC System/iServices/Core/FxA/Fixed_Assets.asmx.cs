using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using iCore.FxA;
using System.ComponentModel.Design;
using System.Net.NetworkInformation;
using Newtonsoft.Json.Linq;
using System.Net.Mail;
using System.Xml.Linq;

namespace DMC_System.iServices.Core.FxA
{
    /// <summary>
    /// Summary description for Fixed_Assets
    /// </summary>
    [WebService(Namespace = "http://dmc-eg.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Fixed_Assets : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Fixed_Assets()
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
            // System.Guid? iQID, System.Guid? PeriodQID, System.Guid? iAccountQID
            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? MethodQID = null;
            if (Data[1].Length != 0)
                MethodQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? CategoryQID = null;
            if (Data[5].Length != 0)
                CategoryQID = new Guid(Data[5]);

            System.Guid? GroupQID = null;
            if (Data[6].Length != 0)
                GroupQID = new Guid(Data[6]);

            System.Guid? ParentQID = null;
            if (Data[7].Length != 0)
                ParentQID = new Guid(Data[7]);

            System.Guid? DisposedReasonQID = null;
            if (Data[8].Length != 0)
                DisposedReasonQID = new Guid(Data[8]);

            System.Guid? iAccountQID = null;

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

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = Fixed_Assets.GetOrigin(
                     iQID,
                     MethodQID,
                     CurrencyQID,
                     EmployeeQID,
                     LocationQID,
                     DepartmentQID,
                     CategoryQID,
                     GroupQID,
                     ParentQID,
                     DisposedReasonQID,
                     iAccountQID
                                 );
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
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? MethodQID = null;
            if (Data[1].Length != 0)
                MethodQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? LocationQID = null;
            if (Data[3].Length != 0)
                LocationQID = new Guid(Data[3]);

            System.Guid? DepartmentQID = null;
            if (Data[4].Length != 0)
                DepartmentQID = new Guid(Data[4]);

            System.Guid? CategoryQID = null;
            if (Data[5].Length != 0)
                CategoryQID = new Guid(Data[5]);

            System.Guid? GroupQID = null;
            if (Data[6].Length != 0)
                GroupQID = new Guid(Data[6]);

            System.Guid? ParentQID = null;
            if (Data[7].Length != 0)
                ParentQID = new Guid(Data[7]);

            System.Guid? DisposedReasonQID = null;
            if (Data[8].Length != 0)
                DisposedReasonQID = new Guid(Data[8]);

            System.Guid? iAccountQID = null;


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

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                Fixed_Assets.GetView(
                    iQID,
                     MethodQID,
                     CurrencyQID,
                     EmployeeQID,
                     LocationQID,
                     DepartmentQID,
                     CategoryQID,
                     GroupQID,
                     ParentQID,
                     DisposedReasonQID,
                     iAccountQID);


                #endregion
                iMessageText = "Number of effected rows is " + Fixed_Assets.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Fixed_Assets.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fixed_Assets.Columns)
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
        public string iFxA_Fixed_Assets_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? MethodQID = null;
            if (Data[1].Length != 0)
                MethodQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[2].Length != 0)
                CurrencyQID = new Guid(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Guid? LocationQID = null;
            if (Data[4].Length != 0)
                LocationQID = new Guid(Data[4]);

            System.Guid? DepartmentQID = null;
            if (Data[5].Length != 0)
                DepartmentQID = new Guid(Data[5]);

            System.Guid? CategoryQID = null;
            if (Data[6].Length != 0)
                CategoryQID = new Guid(Data[6]);

            System.Guid? GroupQID = null;
            if (Data[7].Length != 0)
                GroupQID = new Guid(Data[7]);

            System.Guid? ParentQID = null;
            if (Data[8].Length != 0)
                ParentQID = new Guid(Data[8]);

            System.Guid? DisposedReasonQID = null;
            if (Data[9].Length != 0)
                DisposedReasonQID = new Guid(Data[9]);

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

            #endregion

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
            //#endregion

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);


            #region Fixed_Assets
            try
            {
                #region iFxA_Fixed_Assets_Sp_Qry  
                Fixed_Assets.iFxA_Fixed_Assets_Sp_Qry(

                     ref iAffectedRowsNo,
                     iSession,
                     iLang,
                     ref iProcess,
                     iQID,
                     MethodQID,
                     CurrencyQID,
                     EmployeeQID,
                     LocationQID,
                     DepartmentQID,
                     CategoryQID,
                     GroupQID,
                     ParentQID,
                     DisposedReasonQID,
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


            foreach (System.Data.DataRow dr in Fixed_Assets.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Fixed_Assets.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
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
                #region iFxA_Fixed_Assets_Sp_Qry  
                TotalRecordsNo = Fixed_Assets.iFxA_Fixed_Assets_Fn_Count(null);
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
                #region iFxA_Fixed_Assets_Sp_Qry_Count  
                Fixed_Assets.iFxA_Fixed_Assets_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     MethodQID,
                                     CurrencyQID,
                                     EmployeeQID,
                                     LocationQID,
                                     DepartmentQID,
                                     CategoryQID,
                                     GroupQID,
                                     ParentQID,
                                     DisposedReasonQID,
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

            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iStu].[Fixed_Assets]", iQID, null, null, null, null,
                                                                              null, null, null, ref iMessage, ref iMessageText, null, null, null, null, null);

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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (iQID == null)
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
        public string iFxA_Fixed_Assets_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iUID = Data[1];

            System.String Name = null;
            if (Data[2].Length != 0)
                Name = Convert.ToString(Data[2]);

            System.String Description = null;
            if (Data[3].Length != 0)
                Description = Convert.ToString(Data[3]);

            System.Guid? MethodQID = null;
            if (Data[4].Length != 0)
                MethodQID = new Guid(Data[4]);

            System.String Method = null;
            if (Data[5].Length != 0)
                Method = Convert.ToString(Data[5]);

            System.String DatePart = null;
            if (Data[6].Length != 0)
                DatePart = Convert.ToString(Data[6]);

            System.Int16? Times = null;
            if (Data[7].Length != 0)
                Times = Convert.ToInt16(Data[7]);

            System.Guid? CurrencyQID = null;
            if (Data[8].Length != 0)
                CurrencyQID = new Guid(Data[8]);

            System.Byte? Exchange = null;
            if (Data[9].Length != 0)
                Exchange = Convert.ToByte(Data[9]);

            System.Decimal? ExchangeValue = null;
            if (Data[10].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[10]);

            System.Decimal? Value = null;
            if (Data[11] != null && Data[11].Length != 0)
                Value = Convert.ToDecimal(Data[11]);

            System.Decimal? LocalValue = null;
            if (Data[12].Length != 0)
                LocalValue = Convert.ToDecimal(Data[12]);

            System.Decimal? ResidualValue = null;
            if (Data[13] != null && Data[13].Length != 0)
                ResidualValue = Convert.ToDecimal(Data[13]);

            System.Decimal? LocalResidualValue = null;
            if (Data[14] != null && Data[14].Length != 0)
                LocalResidualValue = Convert.ToDecimal(Data[14]);

            System.Decimal? DepreciableValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                DepreciableValue = Convert.ToDecimal(Data[15]);

            System.Decimal? LocalDepreciableValue = null;
            if (Data[16] != null && Data[16].Length != 0)
                LocalDepreciableValue = Convert.ToDecimal(Data[16]);

            System.Decimal? BookValue = null;
            if (Data[17].Length != 0)
                BookValue = Convert.ToDecimal(Data[17]);

            System.Decimal? LocalBookValue = null;
            if (Data[18] != null && Data[18].Length != 0)
                LocalBookValue = Convert.ToDecimal(Data[18]);

            System.Decimal? DepreciatedValue = null;
            if (Data[19].Length != 0)
                DepreciatedValue = Convert.ToDecimal(Data[19]);

            System.Int16? Depreciated = null;
            if (Data[20].Length != 0)
                Depreciated = Convert.ToInt16(Data[20]);

            System.DateTime? FirstDate = null;
            if (Data[21] != null && Data[21].Length != 0)
                FirstDate = Convert.ToDateTime(Data[21]);

            System.String Image = null;
            if (Data[22] != null && Data[22].Length != 0)
                Image = Convert.ToString(Data[22]);

            System.String Attachment = null;
            if (Data[23] != null && Data[23].Length != 0)
                Attachment = Data[23];

            System.DateTime? BuyDate = null;
            if (Data[24].Length != 0)
                BuyDate = Convert.ToDateTime(Data[24]);

            System.String SerialNumber = null;
            if (Data[25].Length != 0)
                SerialNumber = Data[25];

            System.String ChassisNumber = null;
            if (Data[26].Length != 0)
                ChassisNumber = Data[26];

            System.Int16? Quantity = null;
            if (Data[27] != null && Data[27].Length != 0)
                Quantity = Convert.ToInt16(Data[27]);

            System.Guid? EmployeeQID = null;
            if (Data[28] != null && Data[28].Length != 0)
                EmployeeQID = new Guid(Data[28]);

            System.Guid? LocationQID = null;
            if (Data[29] != null && Data[29].Length != 0)
                LocationQID = new Guid(Data[29]);

            System.Guid? DepartmentQID = null;
            if (Data[30] != null && Data[30].Length != 0)
                DepartmentQID = new Guid(Data[30]);

            System.Guid? CategoryQID = null;
            if (Data[31] != null && Data[31].Length != 0)
                CategoryQID = new Guid(Data[31]);

            System.Guid? GroupQID = null;
            if (Data[32] != null && Data[32].Length != 0)
                GroupQID = new Guid(Data[32]);

            System.Guid? ParentQID = null;
            if (Data[33] != null && Data[33].Length != 0)
                ParentQID = new Guid(Data[33]);

            System.String Disposed = null;
            if (Data[34] != null && Data[34].Length != 0)
                Disposed = Data[34];

            System.DateTime? DisposedDate = null;
            if (Data[35] != null && Data[35].Length != 0)
                DisposedDate = Convert.ToDateTime(Data[35]);

            System.Guid? DisposedReasonQID = null;
            if (Data[36] != null && Data[36].Length != 0)
                DisposedReasonQID = new Guid(Data[36]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-FxA-Fixed_Assets";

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

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);


            try
            {
                #region iFxA_Fixed_Assets_Sp_Ins

                Fixed_Assets.iFxA_Fixed_Assets_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ref iQID,
                iUID,
                Name,
                Description,
                MethodQID,
                Method,
                DatePart,
                Times,
                CurrencyQID,
                Exchange,
                ExchangeValue,
                Value,
                LocalValue,
                ResidualValue,
                LocalResidualValue,
                DepreciableValue,
                LocalDepreciableValue,
                BookValue,
                LocalBookValue,
                DepreciatedValue,
                Depreciated,
                FirstDate,
                Image,
                Attachment,
                BuyDate,
                SerialNumber,
                ChassisNumber,
                Quantity,
                EmployeeQID,
                LocationQID,
                DepartmentQID,
                CategoryQID,
                GroupQID,
                ParentQID,
                Disposed,
                DisposedDate,
                DisposedReasonQID,
                iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
             ref iMessageText);
                #endregion
                // iMessageText = "Number of effected rows is " + Fixed_Assets.Rows.Count.ToString();
            }

            catch (Exception e)
            {

                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetFixed_Assets(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iFxA_Fixed_Assets_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Convert.ToString(Data[3]);

            System.String Description = null;
            if (Data[4].Length != 0)
                Description = Convert.ToString(Data[4]);

            System.Guid? MethodQID = null;
            if (Data[5].Length != 0)
                MethodQID = new Guid(Data[5]);

            System.String Method = null;
            if (Data[6].Length != 0)
                Method = Convert.ToString(Data[6]);

            System.String DatePart = null;
            if (Data[7].Length != 0)
                DatePart = Convert.ToString(Data[7]);

            System.Int16? Times = null;
            if (Data[8].Length != 0)
                Times = Convert.ToInt16(Data[8]);

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Byte? Exchange = null;
            if (Data[10].Length != 0)
                Exchange = Convert.ToByte(Data[10]);

            System.Decimal? ExchangeValue = null;
            if (Data[11].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[11]);

            System.Decimal? Value = null;
            if (Data[12] != null && Data[12].Length != 0)
                Value = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalValue = null;
            if (Data[13].Length != 0)
                LocalValue = Convert.ToDecimal(Data[13]);

            System.Decimal? ResidualValue = null;
            if (Data[14] != null && Data[14].Length != 0)
                ResidualValue = Convert.ToDecimal(Data[14]);

            System.Decimal? LocalResidualValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                LocalResidualValue = Convert.ToDecimal(Data[15]);

            System.Decimal? DepreciableValue = null;
            if (Data[16] != null && Data[16].Length != 0)
                DepreciableValue = Convert.ToDecimal(Data[16]);

            System.Decimal? LocalDepreciableValue = null;
            if (Data[17] != null && Data[17].Length != 0)
                LocalDepreciableValue = Convert.ToDecimal(Data[17]);

            System.Decimal? BookValue = null;
            if (Data[18].Length != 0)
                BookValue = Convert.ToDecimal(Data[18]);

            System.Decimal? LocalBookValue = null;
            if (Data[19] != null && Data[19].Length != 0)
                LocalBookValue = Convert.ToDecimal(Data[19]);

            System.Decimal? DepreciatedValue = null;
            if (Data[20].Length != 0)
                DepreciatedValue = Convert.ToDecimal(Data[20]);

            System.Int16? Depreciated = null;
            if (Data[21].Length != 0)
                Depreciated = Convert.ToInt16(Data[21]);

            System.DateTime? FirstDate = null;
            if (Data[22] != null && Data[22].Length != 0)
                FirstDate = Convert.ToDateTime(Data[22]);

            System.String Image = null;
            if (Data[23] != null && Data[23].Length != 0)
                Image = Convert.ToString(Data[23]);

            System.String Attachment = null;
            if (Data[24] != null && Data[24].Length != 0)
                Attachment = Data[24];

            System.DateTime? BuyDate = null;
            if (Data[25].Length != 0)
                BuyDate = Convert.ToDateTime(Data[25]);

            System.String SerialNumber = null;
            if (Data[26].Length != 0)
                SerialNumber = Data[26];

            System.String ChassisNumber = null;
            if (Data[27].Length != 0)
                ChassisNumber = Data[27];

            System.Int16? Quantity = null;
            if (Data[28] != null && Data[28].Length != 0)
                Quantity = Convert.ToInt16(Data[28]);

            System.Guid? EmployeeQID = null;
            if (Data[29] != null && Data[29].Length != 0)
                EmployeeQID = new Guid(Data[29]);

            System.Guid? LocationQID = null;
            if (Data[30] != null && Data[30].Length != 0)
                LocationQID = new Guid(Data[30]);

            System.Guid? DepartmentQID = null;
            if (Data[31] != null && Data[31].Length != 0)
                DepartmentQID = new Guid(Data[31]);

            System.Guid? CategoryQID = null;
            if (Data[32] != null && Data[32].Length != 0)
                CategoryQID = new Guid(Data[23]);

            System.Guid? GroupQID = null;
            if (Data[33] != null && Data[33].Length != 0)
                GroupQID = new Guid(Data[33]);

            System.Guid? ParentQID = null;
            if (Data[34] != null && Data[34].Length != 0)
                ParentQID = new Guid(Data[34]);

            System.String Disposed = null;
            if (Data[35] != null && Data[35].Length != 0)
                Disposed = Data[35];

            System.DateTime? DisposedDate = null;
            if (Data[36] != null && Data[36].Length != 0)
                DisposedDate = Convert.ToDateTime(Data[36]);

            System.Guid? DisposedReasonQID = null;
            if (Data[37] != null && Data[37].Length != 0)
                DisposedReasonQID = new Guid(Data[37]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-FxA-Fixed_Assets";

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

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);


            try
            {
                #region iFxA_Fixed_Assets_Sp_Upd
                Fixed_Assets.iFxA_Fixed_Assets_Sp_Upd(
                iSession,
                iLang,
                ref iProcess,
                iQID,
                iQIDOld,
                iUID,
                Name,
                Description,
                MethodQID,
                Method,
                DatePart,
                Times,
                CurrencyQID,
                Exchange,
                ExchangeValue,
                Value,
                LocalValue,
                ResidualValue,
                LocalResidualValue,
                DepreciableValue,
                LocalDepreciableValue,
                BookValue,
                LocalBookValue,
                DepreciatedValue,
                Depreciated,
                FirstDate,
                Image,
                Attachment,
                BuyDate,
                SerialNumber,
                ChassisNumber,
                Quantity,
                EmployeeQID,
                LocationQID,
                DepartmentQID,
                CategoryQID,
                GroupQID,
                ParentQID,
                Disposed,
                DisposedDate,
                DisposedReasonQID,
                iAccountQID,
                iModify,
                iModifyTime,
                iModifySystem,
                iModifyDevice,
                iUser,
                ref iMessage,
                ref iMessageText);
                #endregion
                //iMessageText = "Number of effected rows is " + Fixed_Assets.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Fixed_Assets.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fixed_Assets.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetFixed_Assets(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iFxA_Fixed_Assets_Sp_Del(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;


            System.Int32? iReference = null;

            //System.Data.DataRow iAcc;

            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return result;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);


            try
            {
                Fixed_Assets.iFxA_Fixed_Assets_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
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

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iStu].[Fixed_Assets]", iQID, null, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }


        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public void UploadImage()
        {
            int v = HttpContext.Current.Request.Form.Keys.Count;
            string[] Value = new string[v];

            for (int V = 0; V < v; V++)
            {
                Value[V] = HttpContext.Current.Request.Form[V];
            }

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Value[0];
            string ClientMachineName = Value[1];
            string UserName = Value[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    //result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return;
                }
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return;
            }
            #endregion


            Guid? iQID = new Guid(Value[3]);
            Guid? iAccountQID = new Guid(Value[4]);

            HttpFileCollection files = HttpContext.Current.Request.Files;

            HttpPostedFile file = files[0];
            string fname;

            // Checking for Internet Explorer  
            if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" ||
                HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
            {
                string[] testfiles = file.FileName.Split(new char[] { '\\' });
                fname = testfiles[testfiles.Length - 1];
            }
            else
            {
                fname = file.FileName;
            }


            // Get the complete folder path and store the file inside it.
            System.IO.FileInfo info = new System.IO.FileInfo(fname);
            string filename = "/iForms/FxA/Fixed_Assets/Images/" + iQID.ToString().Trim() + info.Extension;

            fname = HttpContext.Current.Server.MapPath(filename);

            info = new System.IO.FileInfo(fname);

            if (info.Exists)
                info.Delete();

            //fname = filename;
            file.SaveAs(fname);


            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            //System.Data.DataRow iAcc;

            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    //result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Assets iFxA_Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);

            try
            {
                iFxA_Fixed_Assets.iFxA_Image_Fixed_Assets_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    filename,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iFxA_Fixed_Assets.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return;
            }

        }

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public void UploadAttachment()
        {
            int v = HttpContext.Current.Request.Form.Keys.Count;
            string[] Value = new string[v];

            for (int V = 0; V < v; V++)
            {
                Value[V] = HttpContext.Current.Request.Form[V];
            }

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Value[0];
            string ClientMachineName = Value[1];
            string UserName = Value[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    //result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return;
                }
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return;
            }
            #endregion


            Guid? iQID = new Guid(Value[3]);
            Guid? iAccountQID = new Guid(Value[4]);

            HttpFileCollection files = HttpContext.Current.Request.Files;

            HttpPostedFile file = files[0];
            string fname;

            // Checking for Internet Explorer  
            if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" ||
                HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
            {
                string[] testfiles = file.FileName.Split(new char[] { '\\' });
                fname = testfiles[testfiles.Length - 1];
            }
            else
            {
                fname = file.FileName;
            }


            // Get the complete folder path and store the file inside it.
            System.IO.FileInfo info = new System.IO.FileInfo(fname);
            string filename = "/iForms/FxA/Fixed_Assets/Attachment/" + iQID.ToString().Trim() + info.Extension;

            fname = HttpContext.Current.Server.MapPath(filename);

            info = new System.IO.FileInfo(fname);

            if (info.Exists)
                info.Delete();

            //fname = filename;
            file.SaveAs(fname);


            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            //System.Data.DataRow iAcc;

            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    //result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Assets iFxA_Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);

            try
            {
                iFxA_Fixed_Assets.iFxA_Attachment_Fixed_Assets_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    filename,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iFxA_Fixed_Assets.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return;
            }

        }


        string GetFixed_Assets(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            //System.Guid? iQID
            System.Guid? MethodQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? EmployeeQID = null;
            System.Guid? LocationQID = null;
            System.Guid? DepartmentQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? GroupQID = null;
            System.Guid? ParentQID = null;
            System.Guid? DisposedReasonQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            //System.Data.DataRow iAcc;
            //iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Assets Fixed_Assets = new iCore.FxA.iFxA_Fixed_Assets(Hallmark);
            #region GetFixed_Assets
            Fixed_Assets.iFxA_Fixed_Assets_Sp_Qry(
                ref iAffectedRowsNo,
                     iSession,
                     iLang,
                     ref iProcess,
                     iQID,
                     MethodQID,
                     CurrencyQID,
                     EmployeeQID,
                     LocationQID,
                     DepartmentQID,
                     CategoryQID,
                     GroupQID,
                     ParentQID,
                     DisposedReasonQID,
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

            foreach (System.Data.DataRow dr in Fixed_Assets.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Fixed_Assets.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime" || dc.ColumnName.Contains("BirthDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            //foreach (System.Data.DataRow dr in Contacts.Rows)
            //{
            //    row = new Dictionary<string, string>();

            //    foreach (System.Data.DataColumn dc in Contacts.Columns)
            //    {
            //        row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
            //    }

            //    rows.Add(row);
            //}
            result += Js.Serialize(rows);
            return result;
        }
        /*
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "FirstName": result = true; break;
                case "SecondName": result = true; break;
                case "ThirdName": result = true; break;
                case "FourthName": result = true; break;
                case "FamilyName": result = true; break;
                case "Title": result = true; break;
                case "FullName": result = true; break;
                case "Nickname": result = true; break;
                case "BirthDate": result = true; break;
                case "BirthZoneQID": result = true; break;
                case "PlaceOfBirth": result = true; break;
                case "Gender": result = true; break;
                case "MaritalQID": result = true; break;
                case "NumberOfDependents": result = true; break;
                case "ReligionQID": result = true; break;
                case "NationalityQID": result = true; break;
                case "MilitaryQID": result = true; break;
                case "SocialInsuranceNo": result = true; break;
                case "TaxRegistrationCode": result = true; break;
                case "TaxSalesRegistrationCode": result = true; break;
                case "CommercialRegisterationNO": result = true; break;
                case "CommercialRegisterationDate": result = true; break;
                case "EstablishedDate": result = true; break;
                case "SiteURL": result = true; break;
                case "LogoURL": result = true; break;
                case "BusinessQID": result = true; break;
                case "National": result = true; break;
                case "Passport": result = true; break;
                case "DriverLicense": result = true; break;
                case "BloodGroupQID": result = true; break;
                case "JobQID": result = true; break;
                case "SecondNationalityQID": result = true; break;
                case "ZoneQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "TemplateQID": result = true; break;
                case "RepQID": result = true; break;
                case "ImageURL": result = true; break;
                case "Active": result = true; break;
                case "UserName": result = true; break;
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
                case "iLangiUID": result = true; break;
                case "iLangName": result = true; break;
                case "iLangFirstName": result = true; break;
                case "iLangSecondName": result = true; break;
                case "iLangThirdName": result = true; break;
                case "iLangFourthName": result = true; break;
                case "iLangFamilyName": result = true; break;
                case "iLangTitle": result = true; break;
                case "iLangFullName": result = true; break;
                case "iLangNickname": result = true; break;
                case "iLangPlaceOfBirth": result = true; break;
                case "iLangGender": result = true; break;
                case "iLangSocialInsuranceNo": result = true; break;
                case "iLangTaxRegistrationCode": result = true; break;
                case "iLangTaxSalesRegistrationCode": result = true; break;
                case "iLangCommercialRegisterationNO": result = true; break;
                case "iLangSiteURL": result = true; break;
                case "iLangLogoURL": result = true; break;
                case "iLangNational": result = true; break;
                case "iLangPassport": result = true; break;
                case "iLangDriverLicense": result = true; break;
                case "iLangImageURL": result = true; break;
                case "iLangUserName": result = true; break;
                case "iLangNotes": result = true; break;
                case "MilitaryQID_Name": result = true; break;
                case "iLangMilitaryQID_Name": result = true; break;
                case "NationalityQID_Name": result = true; break;
                case "iLangNationalityQID_Name": result = true; break;
                case "ReligionQID_Name": result = true; break;
                case "iLangReligionQID_Name": result = true; break;
                case "MaritalQID_Name": result = true; break;
                case "iLangMaritalQID_Name": result = true; break;
                case "BirthZoneQID_Name": result = true; break;
                case "iLangBirthZoneQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
                case "TemplateQID_Name": result = true; break;
                case "iLangTemplateQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "iLangGroupQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "iLangSectionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "iLangSectorQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "iLangDivisionQID_Name": result = true; break;
                case "CategoryQID_CategoryName": result = true; break;
                case "iLangCategoryQID_CategoryName": result = true; break;
                case "ClassQID_ClassName": result = true; break;
                case "iLangClassQID_ClassName": result = true; break;
                case "ZoneQID_Name": result = true; break;
                case "iLangZoneQID_Name": result = true; break;
                case "SecondNationalityQID_Name": result = true; break;
                case "iLangSecondNationalityQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "iLangJobQID_Name": result = true; break;
                case "BloodGroupQID_Name": result = true; break;
                case "iLangBloodGroupQID_Name": result = true; break;
                case "BusinessQID_Name": result = true; break;
                case "iLangBusinessQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
        */

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "MethodQID": result = true; break;
                case "Method": result = true; break;
                case "DatePart": result = true; break;
                case "Times": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ResidualValue": result = true; break;
                case "LocalResidualValue": result = true; break;
                case "DepreciableValue": result = true; break;
                case "LocalDepreciableValue": result = true; break;
                case "BookValue": result = true; break;
                case "LocalBookValue": result = true; break;
                case "DepreciatedValue": result = true; break;
                case "Depreciated": result = true; break;
                case "FirstDate": result = true; break;
                case "Image": result = true; break;
                case "Attachment": result = true; break;
                case "BuyDate": result = true; break;
                case "SerialNumber": result = true; break;
                case "ChassisNumber": result = true; break;
                case "Quantity": result = true; break;
                case "EmployeeQID": result = true; break;
                case "LocationQID": result = true; break;
                case "DepartmentQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "GroupQID": result = true; break;
                case "ParentQID": result = true; break;
                case "Disposed": result = true; break;
                case "DisposedDate": result = true; break;
                case "DisposedReasonQID": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ParentQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "DisposedReasonQID_Name": result = true; break;
                case "MethodQID_Name": result = true; break;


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
