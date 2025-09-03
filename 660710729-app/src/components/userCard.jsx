import React from 'react';

// Component ย่อยๆ
const Avatar = () => (
    <img 
        src="https://scontent.fbkk34-3.fna.fbcdn.net/v/t39.30808-6/473699330_1518273722188901_6320207038345543252_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEOI6cSbi_vch0Q09xyFaHreTAmopkBjkt5MCaimQGOS_HjEE0yGAR_ACxCVWWFcQ7-iiwc80YGnMCS0qot1A3B&_nc_ohc=duSAfmFZAZUQ7kNvwHbvnwB&_nc_oc=AdnNa0VocftZHEevYXNMlIbm-eKV2lmTSLWMnqrSUyv2U8wDYdB_cHCZwwP-KPyIj8o&_nc_zt=23&_nc_ht=scontent.fbkk34-3.fna&_nc_gid=NORswatZEepMYAU5TZK7bg&oh=00_Afb1iiRmFrt41VAsgLnK5HxHMxZ_oeuAJ-W2czud2Zm9ag&oe=68BD7EC1" 
        alt="Perapat"
        style={{
            borderRadius: '50%',
            width: '200px',
            height: '200px',
            border: '2px solid #667eea'
        }}
    />
);

const UserName = () => (
    <h3 style={{ color: '#667eea', margin: '10px 0' }}>
        พีรพัชร คล้ายสำเนียง
    </h3>
);

const UserBio = () => (
    <p style={{ color: '#666', fontSize: '14px' }}>
        Student of Silpakorn University 
    </p>
);

// Component หลักที่ประกอบจาก components ย่อย
const UserCard = () => {
    return (
        <div style={{
            border: '1px solid #6C6E72',
            padding: '20px',
            borderRadius: '12px',
            textAlign: 'center',
            backgroundColor: '#ddebffff',
            maxWidth: '300px',
            margin: '20px auto'
        }}>
            <Avatar />
            <UserName />
            <UserBio />
        </div>
    );
};

export default UserCard;