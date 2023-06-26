using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HrO
{
    /// <summary>
    /// Summary description for Objects
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Objects : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Objects()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "Image": result = true; break;
                case "BuyDate": result = true; break;
                case "SerialNumber": result = true; break;
                case "ChassisNumber": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "CurrencyQID": result = true; break;
                case "EmployeeQID": result = true; break;
                case "LocationQID": result = true; break;
                case "DepartmentQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "GroupQID": result = true; break;
                case "FAQID": result = true; break;
                case "OutOfService": result = true; break;
                case "OutDate": result = true; break;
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
                case "iLangDescription": result = true; break;
                case "iLangSerialNumber": result = true; break;
                case "iLangChassisNumber": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "iLangCategoryQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "iLangDepartmentQID_Name": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "iLangLocationQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "iLangEmployeeQID_iUID": result = true; break;
                case "EmployeeQID_Name": result = true; break;
                case "iLangEmployeeQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "iLangGroupQID_Name": result = true; break;
                case "Attachment": result = true; break;
                case "Quantity": result = true; break;
                default: result = false; break;
            }
            return result;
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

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

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrO_Objects.GetOrigin(
                   iQID,
                   CurrencyQID,
                   EmployeeQID,
                   LocationQID,
                   DepartmentQID,
                   CategoryQID,
                   GroupQID,
                   iAccountQID);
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

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrO_Objects.GetView(
                   iQID,
                   CurrencyQID,
                   EmployeeQID,
                   LocationQID,
                   DepartmentQID,
                   CategoryQID,
                   GroupQID,
                    iAccountQID);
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
        public string iHrO_Objects_Qry(string[] Credential, string[] Data)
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

            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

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

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[7].Length != 0)
                Top = Data[7];

            System.String Where = null;
            if (Data[8].Length != 0)
                Where = Data[8];

            System.String Keyword = null;
            if (Data[9].Length != 0)
                Keyword = Data[9];

            System.String Order = null;
            if (Data[10].Length != 0)
                Order = Data[10];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                   iQID,
                   CurrencyQID,
                   EmployeeQID,
                   LocationQID,
                   DepartmentQID,
                   CategoryQID,
                   GroupQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iHrO_Objects_Fn_Count  
                TotalRecordsNo = iHrO_Objects.iHrO_Objects_Fn_Count(iQID);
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
                #region iHrO_Objects_Sp_Qry_Count  
                iHrO_Objects.iHrO_Objects_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                   iQID,
                                   CurrencyQID,
                                   EmployeeQID,
                                   LocationQID,
                                   DepartmentQID,
                                   CategoryQID,
                                   GroupQID,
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

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in iHrO_Objects.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Objects.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata = formatDataType.GetValue(dr[dc.ColumnName]);
                    row.Add(dc.ColumnName, fielddata);
                }

                rows.Add(row);
            }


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
        public string iHrO_Objects_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.String Name = null;
            if (Data[2].Length != 0)
                Name = Data[2];

            System.String Description = null;
            if (Data[3].Length != 0)
                Description = Data[3];

            System.String Image = null;
            if (Data[4].Length != 0)
                Image = Data[4];

            System.String Attachment = null;
            if (Data[5].Length != 0)
                Attachment = Data[5];

            System.DateTime? BuyDate = null;
            if (Data[6].Length != 0)
                BuyDate = Convert.ToDateTime(Data[6]);

            System.String SerialNumber = null;
            if (Data[7].Length != 0)
                SerialNumber = Data[7];

            
            System.String ChassisNumber = null;
            if (Data[8].Length != 0)
                ChassisNumber = Data[8];
            
            System.Int16? Quantity = null;
            if (Data[9].Length != 0)
                Quantity = Convert.ToInt16(Data[9]);

            System.Decimal? Value = null;
            if (Data[10].Length != 0)
                Value = Convert.ToDecimal(Data[10]);

            System.Decimal? LocalValue = null;
            if (Data[11].Length != 0)
                LocalValue = Convert.ToDecimal(Data[11]);

            System.Guid? CurrencyQID = null;
            if (Data[12].Length != 0)
                CurrencyQID = new Guid(Data[12]);

            System.Guid? EmployeeQID = null;
            if (Data[13].Length != 0)
                EmployeeQID = new Guid(Data[13]);

            System.Guid? LocationQID = null;
            if (Data[14].Length != 0)
                LocationQID = new Guid(Data[14]);

            System.Guid? DepartmentQID = null;
            if (Data[15].Length != 0)
                DepartmentQID = new Guid(Data[15]);

            System.Guid? CategoryQID = null;
            if (Data[16].Length != 0)
                CategoryQID = new Guid(Data[16]);

            System.Guid? GroupQID = null;
            if (Data[17].Length != 0)
                GroupQID = new Guid(Data[17]);

            System.Guid? FAQID = null;
            if (Data[18].Length != 0)
                FAQID = new Guid(Data[18]);

            System.Boolean? OutOfService = null;
            if (Data[19].Length != 0)
                OutOfService = Convert.ToBoolean(Data[19]);

            System.DateTime? OutDate = null;
            if (Data[20].Length != 0)
                OutDate = Convert.ToDateTime(Data[20]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ref iQID,
                    iUID,
                    Name,
                    Description,
                    Image,
                    Attachment,
                    BuyDate,
                    SerialNumber,
                    ChassisNumber,
                    Quantity,
                    Value,
                    LocalValue,
                    CurrencyQID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    CategoryQID,
                    GroupQID,
                    FAQID,
                    OutOfService,
                    OutDate,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iHrO_Objects_Qry(iQID);
            result += "\n}";
            return result;
        }

        string Get_iHrO_Objects_Qry(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CurrencyQID = null;
            System.Guid? EmployeeQID = null;
            System.Guid? LocationQID = null;
            System.Guid? DepartmentQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? GroupQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion


            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Qry(
                     ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                   iQID,
                   CurrencyQID,
                   EmployeeQID,
                   LocationQID,
                   DepartmentQID,
                   CategoryQID,
                   GroupQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in iHrO_Objects.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Objects.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrO_Objects_upd(string[] Credential, string[] Data)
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
            if (Data[2].Length != 0)
                iUID = Data[2];

            System.String Name = null;
            if (Data[3].Length != 0)
                Name = Data[3];

            System.String Description = null;
            if (Data[4].Length != 0)
                Description = Data[4];

            System.String Image = null;
            if (Data[5].Length != 0)
                Image = Data[5];

            System.String Attachment = null;
            if (Data[6].Length != 0)
                Attachment = Data[6];


            System.DateTime? BuyDate = null;
            if (Data[7].Length != 0)
                BuyDate = Convert.ToDateTime(Data[7]);

            System.String SerialNumber = null;
            if (Data[8].Length != 0)
                SerialNumber = Data[8];

            

            System.String ChassisNumber = null;
            if (Data[9].Length != 0)
                ChassisNumber = Data[9];

            System.Int16? Quantity = null;
            if (Data[10].Length != 0)
                Quantity = Convert.ToInt16(Data[10]);


            System.Decimal? Value = null;
            if (Data[11].Length != 0)
                Value = Convert.ToDecimal(Data[11]);

            System.Decimal? LocalValue = null;
            if (Data[12].Length != 0)
                LocalValue = Convert.ToDecimal(Data[12]);

            System.Guid? CurrencyQID = null;
            if (Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);

            System.Guid? EmployeeQID = null;
            if (Data[14].Length != 0)
                EmployeeQID = new Guid(Data[14]);

            System.Guid? LocationQID = null;
            if (Data[15].Length != 0)
                LocationQID = new Guid(Data[15]);
            
            System.Guid? DepartmentQID = null;
            if (Data[16].Length != 0)
                DepartmentQID = new Guid(Data[16]);

            System.Guid? CategoryQID = null;
            if (Data[17].Length != 0)
                CategoryQID = new Guid(Data[17]);

            System.Guid? GroupQID = null;
            if (Data[18].Length != 0)
                GroupQID = new Guid(Data[18]);

            System.Guid? FAQID = null;
            if (Data[19].Length != 0)
                FAQID = new Guid(Data[19]);

            System.Boolean? OutOfService = null;
            if (Data[20].Length != 0)
                OutOfService = Convert.ToBoolean(Data[20]);

            System.DateTime? OutDate = null;
            if (Data[21].Length != 0)
                OutDate = Convert.ToDateTime(Data[21]);


            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrT-week-Plans";

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                     iQID,
                     iQIDOld,
                    iUID,
                    Name,
                    Description,
                    Image,
                    Attachment,
                    BuyDate,
                    SerialNumber,
                    ChassisNumber,
                    Quantity,
                    Value,
                    LocalValue,
                    CurrencyQID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    CategoryQID,
                    GroupQID,
                    FAQID,
                    OutOfService,
                    OutDate,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Objects.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iHrO_Objects_Qry(iQID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrO_Objects_del(string[] Credential, string[] Data)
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

            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Del(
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

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in iHrO_Objects.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Objects.Columns)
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
        public string iHrO_Objects_Qry_Count(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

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

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[7].Length != 0)
                Where = Data[7];

            System.String Keyword = null;
            if (Data[8].Length != 0)
                Keyword = Data[8];

            System.Int32? NoOfRecords = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    CurrencyQID,
                    EmployeeQID,
                    LocationQID,
                    DepartmentQID,
                    CategoryQID,
                    GroupQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref NoOfRecords);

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

            foreach (System.Data.DataRow dr in iHrO_Objects.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Objects.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrO_Image_Objects_upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String Image = null;
            if (Data[1].Length != 0)
                Image = Data[1];

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Image_Objects_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                     iQID,
                    Image,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Objects.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iHrO_Objects_Qry(iQID);
            result += "\n}";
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
                return ;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    //result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return ;
                }
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return ;
            }
            #endregion


            Guid? ObjectQID = new Guid(Value[3]);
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
            string filename = "/iForms/HrO/Objects/Images/" + ObjectQID.ToString().Trim() + info.Extension;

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

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Image_Objects_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    filename,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Objects.Rows.Count.ToString();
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


            Guid? ObjectQID = new Guid(Value[3]);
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
            string filename = "/iForms/HrO/Objects/Attachment/" + ObjectQID.ToString().Trim() + info.Extension;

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

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Attachment_Objects_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    filename,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Objects.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return;
            }

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrO_Object_setFree(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);


            System.Guid? iAccountQID = null;


            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "iHrO-Set-Object-Free";

            System.String iEntryDevice = System.Net.Dns.GetHostEntry(HttpContext.Current.Request.ServerVariables["REMOTE_HOST"]).HostName;


            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Objects iHrO_Objects = new iCore.HR.HrO.iHrO_Objects(Hallmark);

            try
            {
                iHrO_Objects.iHrO_Objects_Sp_Free(
                    iSession,
                    iLang,
                    ref iProcess,
                     iQID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Objects.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iHrO_Objects_Qry(iQID);
            result += "\n}";
            return result;

        }

    }
}
